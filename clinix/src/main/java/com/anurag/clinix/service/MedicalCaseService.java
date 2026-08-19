package com.anurag.clinix.service;

import com.anurag.clinix.model.*;
import com.anurag.clinix.repository.*;
import lombok.RequiredArgsConstructor;
import org.apache.logging.log4j.ThreadContext;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MedicalCaseService {

    private final MedicalCaseRepository caseRepository;
    private final AuditEventRepository auditRepository;
    private final UserRepository userRepository;
    private final DoctorProfileRepository doctorProfileRepository;
    private final PatientProfileRepository patientProfileRepository;
    private final EmailService emailService;

    // 🌟 FIXED: Unified into one robust method with guards and audit logging
    @Transactional
    public MedicalCase createCase(String patientEmail, MedicalCase intakeData) {
        User user = userRepository.findByEmail(patientEmail)
                .orElseThrow(() -> new IllegalArgumentException("Patient registration identity not found."));

        PatientProfile patientProfile = patientProfileRepository.findById(user.getId())
                .orElseThrow(() -> new IllegalStateException("Patient health metadata profile missing."));

        int severityScore = calculateTriageScore(intakeData.getPrimarySymptom());

        // Robust Guard: Prevents null department routing errors
        String assignedDept = intakeData.getTargetDepartment();
        if (assignedDept == null || assignedDept.trim().isEmpty()) {
            throw new IllegalArgumentException("Target clinical department pool parameter is missing.");
        }

        MedicalCase medicalCase = MedicalCase.builder()
                .patient(patientProfile) // Relational Mapping
                .fullName(intakeData.getFullName())
                .age(intakeData.getAge())
                .gender(intakeData.getGender())
                .dob(intakeData.getDob())
                .language(intakeData.getLanguage())
                .mobileNumber(intakeData.getMobileNumber())
                .emergencyContact(intakeData.getEmergencyContact())
                .primarySymptom(intakeData.getPrimarySymptom())
                .targetDepartment(assignedDept.toUpperCase().trim()) // Clean string parsing
                .govIdType(intakeData.getGovIdType())
                .govIdNumber(intakeData.getGovIdNumber())
                .severityScore(severityScore)
                .status(CaseState.TRIAGED) // Automatically sets to TRIAGED
                .createdAt(java.time.LocalDateTime.now())
                .build();

        MedicalCase savedCase = caseRepository.save(medicalCase);

        logAuditEvent(patientEmail, "CASE_CREATED",
                "Patient filed case #" + savedCase.getId() + " inside " + savedCase.getTargetDepartment() + " pool.");

        return savedCase;
    }

    @Transactional(readOnly = true)
    public List<MedicalCase> getDepartmentQueue(String department) {
        // 🌟 FIXED: Now fetches both brand new intakes AND deferred cases
        return caseRepository.findByTargetDepartmentAndStatusInOrderBySeverityScoreDesc(
                department.toUpperCase(),
                List.of(CaseState.TRIAGED, CaseState.WAITING)
        );
    }

    @Transactional
    public MedicalCase assignDoctorToCase(Long caseId, String doctorEmail) {
        MedicalCase medicalCase = caseRepository.findByIdWithPessimisticLock(caseId)
                .orElseThrow(() -> new IllegalArgumentException("Medical case profile not found."));

        if (medicalCase.getStatus() != CaseState.TRIAGED && medicalCase.getStatus() != CaseState.WAITING) {
            throw new IllegalStateException("This case has already been processed or assigned.");
        }

        User docUser = userRepository.findByEmail(doctorEmail)
                .orElseThrow(() -> new IllegalArgumentException("Doctor registration identity missing."));

        DoctorProfile doctorProfile = doctorProfileRepository.findById(docUser.getId())
                .orElseThrow(() -> new IllegalStateException("Doctor specialization metadata missing."));

        // 🌟 FIXED: Cross-Department Protection Guard Restored
        if (!medicalCase.getTargetDepartment().equalsIgnoreCase(doctorProfile.getDepartment())) {
            throw new SecurityException("Access Denied: You cannot accept cases assigned to other medical departments.");
        }

        medicalCase.setAssignedDoctor(doctorProfile);
        medicalCase.setStatus(CaseState.ASSIGNED);

        MedicalCase updatedCase = caseRepository.save(medicalCase);
        logAuditEvent(doctorEmail, "CASE_ASSIGNED", "Doctor took processing ownership of case #" + caseId);

        emailService.sendStatusUpdateEmail(medicalCase.getPatient().getUser().getEmail(), medicalCase, "ASSIGNED");

        return updatedCase;
    }

    @Transactional
    public MedicalCase moveCaseToWaiting(Long caseId, String actorEmail) {
        MedicalCase medicalCase = caseRepository.findByIdWithPessimisticLock(caseId)
                .orElseThrow(() -> new IllegalArgumentException("Medical case profile not found."));

        if (medicalCase.getStatus() != CaseState.TRIAGED && medicalCase.getStatus() != CaseState.ASSIGNED) {
            throw new IllegalStateException("Only active or newly assigned cases can be deferred to the waiting state.");
        }

        medicalCase.setStatus(CaseState.WAITING);
        medicalCase.setAssignedDoctor(null); // 🌟 FIXED: Clear doctor ownership if deferred back to open queue

        MedicalCase updatedCase = caseRepository.save(medicalCase);
        logAuditEvent(actorEmail, "CASE_DEFERRED", "Case #" + caseId + " shifted to open WAITING state.");
        return updatedCase;
    }

    @Transactional
    public MedicalCase startExamination(Long caseId, String doctorEmail) {
        MedicalCase medicalCase = caseRepository.findByIdWithPessimisticLock(caseId)
                .orElseThrow(() -> new IllegalArgumentException("Medical case profile not found."));

        if (medicalCase.getAssignedDoctor() == null || !doctorEmail.equals(medicalCase.getAssignedDoctor().getUser().getEmail())) {
            throw new IllegalArgumentException("Access Denied: You are not the assigned medical professional.");
        }

        if (medicalCase.getStatus() != CaseState.ASSIGNED) {
            throw new IllegalStateException("Case must be in ASSIGNED status before starting execution.");
        }

        medicalCase.setStatus(CaseState.IN_PROGRESS);
        MedicalCase updatedCase = caseRepository.save(medicalCase);

        logAuditEvent(doctorEmail, "EXAM_STARTED", "Doctor started clinical review on case #" + caseId);
        return updatedCase;
    }

    // 🌟 FIXED: Restored the missing method required by your Controller!
    @Transactional
    public MedicalCase completeCaseWithDetails(Long caseId, String doctorEmail, String clinicalNotes, String prescription) {
        MedicalCase medicalCase = caseRepository.findByIdWithPessimisticLock(caseId)
                .orElseThrow(() -> new IllegalArgumentException("Medical case profile not found."));

        if (medicalCase.getAssignedDoctor() == null || !doctorEmail.equals(medicalCase.getAssignedDoctor().getUser().getEmail())) {
            throw new IllegalArgumentException("Access Denied: You are not assigned to this file.");
        }

        medicalCase.setClinicalNotes(clinicalNotes);
        medicalCase.setPrescription(prescription);
        medicalCase.setStatus(CaseState.COMPLETED);

        MedicalCase updatedCase = caseRepository.save(medicalCase);
        logAuditEvent(doctorEmail, "CASE_COMPLETED", "Doctor finalized diagnostic report for case #" + caseId);

        emailService.sendStatusUpdateEmail(medicalCase.getPatient().getUser().getEmail(), medicalCase, "COMPLETED");
        return updatedCase;
    }

    @Transactional(readOnly = true)
    public List<MedicalCase> getActivePatientPipeline(String patientEmail) {
        return caseRepository.findByPatientUserEmailAndStatusNotOrderByCreatedAtDesc(patientEmail, CaseState.COMPLETED);
    }

    @Transactional(readOnly = true)
    public List<MedicalCase> getPatientHistoryLogs(String patientEmail) {
        return caseRepository.findByPatientUserEmailAndStatusOrderByCreatedAtDesc(patientEmail, CaseState.COMPLETED);
    }

    @Transactional(readOnly = true)
    public List<MedicalCase> getDoctorActiveQueue(String doctorEmail) {
        return caseRepository.findByAssignedDoctorUserEmailAndStatusNot(doctorEmail, CaseState.COMPLETED);
    }

    private int calculateTriageScore(String symptom) {
        if (symptom == null) return 20;
        String input = symptom.toLowerCase();
        if (input.contains("chest pain") || input.contains("heart") || input.contains("breathing")) {
            return 95;
        } else if (input.contains("fracture") || input.contains("bleeding") || input.contains("fever")) {
            return 60;
        }
        return 20;
    }

    private void logAuditEvent(String actor, String action, String details) {
        String correlationId = ThreadContext.get("X-Correlation-ID");
        if (correlationId == null) correlationId = "SYSTEM-GEN-SYSTEM";

        auditRepository.save(AuditEvent.builder()
                .actorUsername(actor)
                .action(action)
                .details(details)
                .correlationId(correlationId)
                .clientIp("127.0.0.1")
                .build());
    }

    @Transactional(readOnly = true)
    public List<MedicalCase> getAllCases() {
        // Fetches every single case in the database for the Admin global view
        return caseRepository.findAllWithDetails();
    }

    @Transactional(readOnly = true)
    public MedicalCase getCaseById(Long caseId, String currentUserEmail) {
        MedicalCase medicalCase = caseRepository.findById(caseId)
                .orElseThrow(() -> new IllegalArgumentException("Case record not found."));

        // Strict ownership validation check
        boolean isPatientOwner = medicalCase.getPatient().getUser().getEmail().equalsIgnoreCase(currentUserEmail);
        boolean isAssignedDoctor = medicalCase.getAssignedDoctor() != null &&
                medicalCase.getAssignedDoctor().getUser().getEmail().equalsIgnoreCase(currentUserEmail);

        if (!isPatientOwner && !isAssignedDoctor) {
            throw new org.springframework.security.access.AccessDeniedException("Unauthorized access to this clinical profile.");
        }

        return medicalCase;
    }
}