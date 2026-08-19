package com.anurag.clinix.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "medical_cases")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MedicalCase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🌟 RELATION: Link directly to the specific Patient Profile entry
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_profile_id", nullable = false)
    private PatientProfile patient;

    // 🌟 RELATION: Link directly to the assigned Doctor Profile entry (nullable initially)
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "doctor_profile_id")
    private DoctorProfile assignedDoctor;

    private String fullName;
    private String age;
    private String gender;
    private String dob;
    private String language;
    private String mobileNumber;
    private String emergencyContact;

    // Clinical Context Parameters
    @Column(columnDefinition = "TEXT", nullable = false)
    private String primarySymptom;

    @Column(nullable = false, length = 50)
    private String targetDepartment;

    private Integer severityScore;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CaseState status; // TRIAGED, ASSIGNED, IN_PROGRESS, COMPLETED

    // Government & Insurance Triage References
    private String govIdType; // "Aadhaar", "ESI", "Ayushman Bharat"
    private String govIdNumber; // Processed safely using generic placeholders in runtime logs

    // Post-Exam Clinical Report Summary
    @Column(columnDefinition = "TEXT")
    private String clinicalNotes;

    @Column(columnDefinition = "TEXT")
    private String prescription;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
    }

    public String getMaskedGovIdNumber() {
        if (this.govIdNumber == null || this.govIdNumber.length() < 4) {
            return "XXXX-XXXX";
        }
        int length = this.govIdNumber.length();
        String lastFourDigits = this.govIdNumber.substring(length - 4);
        return "XXXX-XXXX-" + lastFourDigits;
    }
}