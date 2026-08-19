package com.anurag.clinix.controller;

import com.anurag.clinix.model.AuditLog;
import com.anurag.clinix.model.MedicalCase;
import com.anurag.clinix.repository.AuditLogRepository;
import com.anurag.clinix.service.MedicalCaseService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequiredArgsConstructor
public class AdminController {

    private final com.anurag.clinix.repository.AuditEventRepository auditRepository;
    @Autowired
    private AuditLogRepository auditLogRepository;
    private MedicalCaseService caseService;

    @GetMapping("/audit-trail")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<com.anurag.clinix.model.AuditEvent>> getAuditTrail() {
        return ResponseEntity.ok(auditRepository.findAll());
    }

    @GetMapping("/audit-logs")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')") // Hardlocked to admin roles
    public ResponseEntity<List<AuditLog>> getAllSystemLogs() {
        // Fetches logs sorted by the latest timestamp so recent actions appear first
        List<AuditLog> logs = auditLogRepository.findAll(org.springframework.data.domain.Sort.by(org.springframework.data.domain.Sort.Direction.DESC, "timestamp"));
        return ResponseEntity.ok(logs);
    }

    @GetMapping("/cases/all")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<List<MedicalCase>> getAllCasesForAdmin() {
        return ResponseEntity.ok(caseService.getAllCases());
    }
}