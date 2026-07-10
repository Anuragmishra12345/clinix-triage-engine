package com.anurag.clinix.controller;

import com.anurag.clinix.model.MedicalCase;
import com.anurag.clinix.service.MedicalCaseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cases")
@RequiredArgsConstructor
public class CaseController {

    private final MedicalCaseService caseService;

    /**
     * Endpoint 1: Allows Patients to file a new medical case.
     */
    @PostMapping("/create")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<MedicalCase> createCase(
            @RequestBody Map<String, String> requestBody,
            @AuthenticationPrincipal String patientEmail) {

        String symptom = requestBody.get("primarySymptom");
        String department = requestBody.get("targetDepartment");

        if (symptom == null || department == null) {
            return ResponseEntity.badRequest().build();
        }

        MedicalCase createdCase = caseService.createCase(patientEmail, symptom, department);
        return ResponseEntity.ok(createdCase);
    }

    /**
     * Endpoint 2: Fetches the prioritized triage waiting queue for a specific clinical department.
     */
    @GetMapping("/queue/{department}")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<List<MedicalCase>> getDepartmentQueue(@PathVariable String department) {
        List<MedicalCase> queue = caseService.getDepartmentQueue(department);
        return ResponseEntity.ok(queue);
    }

    /**
     * Endpoint 3: Connects a waiting triage case profile to an active doctor.
     */
    @PostMapping("/{caseId}/assign")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<MedicalCase> assignToDoctor(
            @PathVariable Long caseId,
            @AuthenticationPrincipal String doctorEmail) {

        MedicalCase updatedCase = caseService.assignDoctorToCase(caseId, doctorEmail);
        return ResponseEntity.ok(updatedCase);
    }

    /**
     * NEW: Endpoint 4: Defers an active case into the WAITING status.
     */
    @PostMapping("/{caseId}/defer")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<MedicalCase> deferCase(
            @PathVariable Long caseId,
            @AuthenticationPrincipal String doctorEmail) {

        MedicalCase updatedCase = caseService.moveCaseToWaiting(caseId, doctorEmail);
        return ResponseEntity.ok(updatedCase);
    }

    /**
     * NEW: Endpoint 5: Advances an assigned case status to IN_PROGRESS.
     */
    @PostMapping("/{caseId}/start-exam")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<MedicalCase> startExamination(
            @PathVariable Long caseId,
            @AuthenticationPrincipal String doctorEmail) {

        MedicalCase updatedCase = caseService.startExamination(caseId, doctorEmail);
        return ResponseEntity.ok(updatedCase);
    }

    /**
     * NEW: Endpoint 6: Closes out a case status file to COMPLETED.
     */
    @PostMapping("/{caseId}/complete")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<MedicalCase> completeCase(
            @PathVariable Long caseId,
            @AuthenticationPrincipal String doctorEmail) {

        MedicalCase updatedCase = caseService.completeCase(caseId, doctorEmail);
        return ResponseEntity.ok(updatedCase);
    }
}