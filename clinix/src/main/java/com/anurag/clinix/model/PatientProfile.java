package com.anurag.clinix.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "patient_profiles")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PatientProfile {

    @Id
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @MapsId // 🌟 Shares the primary key ID of the parent User account record
    @JoinColumn(name = "user_id")
    private User user;

    private int age;
    private String gender;
    private String homeAddress;
    private String emergencyContact;

    @Column(unique = true, length = 50)
    private String identityCardNumber; // For Aadhaar / Gov IDs
}