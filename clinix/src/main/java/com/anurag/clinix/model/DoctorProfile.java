package com.anurag.clinix.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "doctor_profiles")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DoctorProfile {

    @Id
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @MapsId // 🌟 Crucial: Shares the primary key ID of the parent User entity record
    @JoinColumn(name = "user_id")
    private User user;

    @Column(nullable = false, length = 50)
    private String department; // e.g., "CARDIOLOGY", "NEUROLOGY"

    @Column(unique = true, length = 30)
    private String licenseNumber;

    @Builder.Default
    private boolean isAvailable = true;
}