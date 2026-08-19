package com.anurag.clinix.controller;

import com.anurag.clinix.model.AuditLog;
import com.anurag.clinix.model.MedicalCase;
import com.anurag.clinix.repository.AuditLogRepository;
import com.anurag.clinix.service.MedicalCaseService;
import com.anurag.clinix.service.PdfReportService;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cases")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequiredArgsConstructor
public class CaseController {

    private final MedicalCaseService caseService;
    private final PdfReportService pdfReportService;
    private final AuditLogRepository auditLogRepository;

    @PostMapping("/create")
    @PreAuthorize("hasAuthority('ROLE_PATIENT')")
    public ResponseEntity<MedicalCase> createCase(@RequestBody MedicalCase intakeRequest, Authentication authentication) {
        String patientEmail = authentication.getName();
        if (intakeRequest.getPrimarySymptom() == null || intakeRequest.getTargetDepartment() == null) {
            return ResponseEntity.badRequest().build();
        }
        MedicalCase createdCase = caseService.createCase(patientEmail, intakeRequest);
        return ResponseEntity.ok(createdCase);
    }

    @GetMapping("/queue/{department}")
    @PreAuthorize("hasAuthority('ROLE_DOCTOR')")
    public ResponseEntity<List<MedicalCase>> getDepartmentQueue(@PathVariable String department) {
        List<MedicalCase> queue = caseService.getDepartmentQueue(department);
        return ResponseEntity.ok(queue);
    }

    @PostMapping("/{caseId}/assign")
    @PreAuthorize("hasAuthority('ROLE_DOCTOR')")
    public ResponseEntity<MedicalCase> assignToDoctor(@PathVariable Long caseId, Authentication authentication) {
        String doctorEmail = authentication.getName();
        MedicalCase updatedCase = caseService.assignDoctorToCase(caseId, doctorEmail);
        return ResponseEntity.ok(updatedCase);
    }

    @PostMapping("/{caseId}/defer")
    @PreAuthorize("hasAuthority('ROLE_DOCTOR')")
    public ResponseEntity<MedicalCase> deferCase(@PathVariable Long caseId, Authentication authentication) {
        String doctorEmail = authentication.getName();
        MedicalCase updatedCase = caseService.moveCaseToWaiting(caseId, doctorEmail);
        return ResponseEntity.ok(updatedCase);
    }

    @PostMapping("/{caseId}/start-exam")
    @PreAuthorize("hasAuthority('ROLE_DOCTOR')")
    public ResponseEntity<MedicalCase> startExamination(@PathVariable Long caseId, Authentication authentication) {
        String doctorEmail = authentication.getName();
        MedicalCase updatedCase = caseService.startExamination(caseId, doctorEmail);
        return ResponseEntity.ok(updatedCase);
    }

    @PostMapping("/{caseId}/complete")
    @PreAuthorize("hasAuthority('ROLE_DOCTOR')")
    public ResponseEntity<MedicalCase> completeCase(
            @PathVariable Long caseId,
            @RequestBody Map<String, String> details,
            Authentication authentication) {

        String doctorEmail = authentication.getName();
        String clinicalNotes = details.get("clinicalNotes");
        String prescription = details.get("prescription");

        MedicalCase updatedCase = caseService.completeCaseWithDetails(caseId, doctorEmail, clinicalNotes, prescription);
        return ResponseEntity.ok(updatedCase);
    }

    @GetMapping("/patient/active-pipeline")
    @PreAuthorize("hasAuthority('ROLE_PATIENT')")
    public ResponseEntity<List<MedicalCase>> getActivePipeline(Authentication authentication) {
        String patientEmail = authentication.getName();
        return ResponseEntity.ok(caseService.getActivePatientPipeline(patientEmail));
    }

    @GetMapping("/patient/history")
    @PreAuthorize("hasAuthority('ROLE_PATIENT')")
    public ResponseEntity<List<MedicalCase>> getPatientHistory(Authentication authentication) {
        String patientEmail = authentication.getName();
        return ResponseEntity.ok(caseService.getPatientHistoryLogs(patientEmail));
    }

    @GetMapping("/my-queue")
    @PreAuthorize("hasAuthority('ROLE_DOCTOR')")
    public ResponseEntity<List<MedicalCase>> getDoctorActiveQueue(Authentication authentication) {
        String doctorEmail = authentication.getName();
        List<MedicalCase> activeQueue = caseService.getDoctorActiveQueue(doctorEmail);
        return ResponseEntity.ok(activeQueue);
    }

    
    @GetMapping("/{caseId}/download-report")
    @PreAuthorize("hasAuthority('ROLE_PATIENT')")
    public void downloadReport(
            @PathVariable Long caseId,
            HttpServletResponse response,
            java.security.Principal principal // 🌟 Spring Boot injects this automatically!
    ) throws Exception {

        // Now principal.getName() will work perfectly without needing a 'request' object
        MedicalCase medicalCase = caseService.getCaseById(caseId, principal.getName());

        // 2. Set response headers
        response.setContentType("application/pdf");
        response.setHeader("Content-Disposition", "attachment; filename=PrimeLife_Report_" + caseId + ".pdf");

        // Inject your new auditLogRepository bean into CaseController
        auditLogRepository.save(new AuditLog(principal.getName(), "DOWNLOAD_PDF", caseId));
        pdfReportService.generatePdf(medicalCase, response.getOutputStream());
    }
}