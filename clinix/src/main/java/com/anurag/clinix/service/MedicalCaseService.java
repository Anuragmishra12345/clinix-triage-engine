package com.anurag.clinix.service;

import com.anurag.clinix.model.AuditEvent;
import com.anurag.clinix.model.CaseState;
import com.anurag.clinix.model.MedicalCase;
import com.anurag.clinix.repository.AuditEventRepository;
import com.anurag.clinix.repository.MedicalCaseRepository;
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

    @Transactional
    public MedicalCase createCase(String patientId, String primarySymptom, String department) {
        int severityScore = calculateTriageScore(primarySymptom);

        MedicalCase medicalCase = MedicalCase.builder()
                .patientId(patientId)
                .primarySymptom(primarySymptom)
                .targetDepartment(department.toUpperCase())
                .severityScore(severityScore)
                .status(CaseState.TRIAGED)
                .build();

        MedicalCase savedCase = caseRepository.save(medicalCase);

        logAuditEvent(patientId, "CASE_CREATED",
                "Patient filed case #" + savedCase.getId() + " in " + department + " queue. Severity score: " + severityScore);

        return savedCase;
    }

    @Transactional(readOnly = true)
    public List<MedicalCase> getDepartmentQueue(String department) {
        return caseRepository.findByTargetDepartmentAndStatusOrderBySeverityScoreDesc(
                department.toUpperCase(),
                CaseState.TRIAGED
        );
    }

    @Transactional
    public MedicalCase assignDoctorToCase(Long caseId, String doctorId) {
        MedicalCase medicalCase = caseRepository.findByIdWithPessimisticLock(caseId)
                .orElseThrow(() -> new IllegalArgumentException("Medical case profile not found."));

        if (medicalCase.getStatus() != CaseState.TRIAGED && medicalCase.getStatus() != CaseState.WAITING) {
            throw new IllegalStateException("This case has already been processed or assigned by another professional.");
        }

        medicalCase.setAssignedDoctorId(doctorId);
        medicalCase.setStatus(CaseState.ASSIGNED);

        MedicalCase updatedCase = caseRepository.save(medicalCase);

        logAuditEvent(doctorId, "CASE_ASSIGNED",
                "Doctor " + doctorId + " took processing ownership of case #" + caseId);

        return updatedCase;
    }


    @Transactional
    public MedicalCase moveCaseToWaiting(Long caseId, String actorId) {
        MedicalCase medicalCase = caseRepository.findByIdWithPessimisticLock(caseId)
                .orElseThrow(() -> new IllegalArgumentException("Medical case profile not found."));

        if (medicalCase.getStatus() != CaseState.TRIAGED) {
            throw new IllegalStateException("Only active triaged cases can be deferred to the waiting state.");
        }

        medicalCase.setStatus(CaseState.WAITING);
        MedicalCase updatedCase = caseRepository.save(medicalCase);

        logAuditEvent(actorId, "CASE_DEFERRED", "Case #" + caseId + " shifted to WAITING state.");
        return updatedCase;
    }


    @Transactional
    public MedicalCase startExamination(Long caseId, String doctorId) {
        MedicalCase medicalCase = caseRepository.findByIdWithPessimisticLock(caseId)
                .orElseThrow(() -> new IllegalArgumentException("Medical case profile not found."));

        // Security Guard: Ensure the current doctor is the one who actually checked out this case
        if (!doctorId.equals(medicalCase.getAssignedDoctorId())) {
            throw new IllegalArgumentException("Access Denied: You are not the assigned medical professional for this file.");
        }

        if (medicalCase.getStatus() != CaseState.ASSIGNED) {
            throw new IllegalStateException("Case must be in ASSIGNED status before starting the examination.");
        }

        medicalCase.setStatus(CaseState.IN_PROGRESS);
        MedicalCase updatedCase = caseRepository.save(medicalCase);

        logAuditEvent(doctorId, "EXAM_STARTED", "Doctor started active clinical review on case #" + caseId);
        return updatedCase;
    }


    @Transactional
    public MedicalCase completeCase(Long caseId, String doctorId) {
        MedicalCase medicalCase = caseRepository.findByIdWithPessimisticLock(caseId)
                .orElseThrow(() -> new IllegalArgumentException("Medical case profile not found."));

        if (!doctorId.equals(medicalCase.getAssignedDoctorId())) {
            throw new IllegalArgumentException("Access Denied: You are not the assigned medical professional for this file.");
        }

        if (medicalCase.getStatus() != CaseState.IN_PROGRESS) {
            throw new IllegalStateException("Cannot finalize a case that is not currently IN_PROGRESS.");
        }

        medicalCase.setStatus(CaseState.COMPLETED);
        MedicalCase updatedCase = caseRepository.save(medicalCase);

        logAuditEvent(doctorId, "CASE_COMPLETED", "Doctor closed out case file #" + caseId);
        return updatedCase;
    }

    private int calculateTriageScore(String symptom) {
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
        if (correlationId == null) {
            correlationId = "SYSTEM-GEN-SYSTEM";
        }

        AuditEvent event = AuditEvent.builder()
                .actorUsername(actor)
                .action(action)
                .details(details)
                .correlationId(correlationId)
                .clientIp("127.0.0.1")
                .build();

        auditRepository.save(event);
    }
}