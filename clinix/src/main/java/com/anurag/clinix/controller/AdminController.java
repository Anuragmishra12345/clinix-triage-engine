package com.anurag.clinix.controller;

import com.anurag.clinix.model.AuditEvent;
import com.anurag.clinix.repository.AuditEventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AuditEventRepository auditRepository;


    @GetMapping("/audit-trail")
    public ResponseEntity<List<AuditEvent>> getGlobalAuditTrail() {
        return ResponseEntity.ok(auditRepository.findAll());
    }
}