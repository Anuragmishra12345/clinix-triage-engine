package com.anurag.clinix.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "system_audit_logs")
public class AuditLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String actorEmail;
    private String actionType; // e.g., "VIEW_RECORD", "DOWNLOAD_PDF"
    private Long targetedCaseId;
    private LocalDateTime timestamp;

    public AuditLog() {}
    public AuditLog(String actorEmail, String actionType, Long targetedCaseId) {
        this.actorEmail = actorEmail;
        this.actionType = actionType;
        this.targetedCaseId = targetedCaseId;
        this.timestamp = LocalDateTime.now();
    }

}