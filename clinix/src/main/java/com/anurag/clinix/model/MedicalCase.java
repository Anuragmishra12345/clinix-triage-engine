package com.anurag.clinix.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name="medical_case")
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicalCase {
    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false)
    private String patientId;

    private String assignedDoctorId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private CaseState status = CaseState.CREATED;

    @Column(nullable = false)
    private String primarySymptom;

    @Column(columnDefinition = "TEXT")
    private String clinicalNotes;

    @Column(nullable = false)
    private Integer severityScore;

    @Column(nullable = false)
    private String targetDepartment;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate(){
        this.createdAt=LocalDateTime.now();
        this.updatedAt=LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate(){
        this.updatedAt=LocalDateTime.now();
    }
}