package com.anurag.clinix.service;

import com.anurag.clinix.model.*;
import com.anurag.clinix.repository.*;
import com.anurag.clinix.security.JwtService;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

    private final UserRepository userRepository;
    private final DoctorProfileRepository doctorProfileRepository;
    private final PatientProfileRepository patientProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    @Value("${google.client.id}")
    private String googleClientId;

    // 🌟 DYNAMIC INJECTION: Safely decoupled configuration keys
    @Value("${clinix.security.admin-key}")
    private String adminSignupKey;

    @Value("${clinix.security.doctor-key}")
    private String doctorSignupKey;

    @Transactional
    public String register(Map<String, String> request) {
        String email = request.get("email");
        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("An account with this email address already exists.");
        }

        UserRole role = UserRole.valueOf(request.get("role").toUpperCase());
        String secretKey = request.get("secretKey");

        // 🌟 1. Structural Access Key Verification Verification Guard (Using Injected Keys)
        if (role == UserRole.ROLE_ADMIN && !adminSignupKey.equals(secretKey)) {
            throw new SecurityException("Access Denied: Invalid Administrative Secret Key.");
        }
        if (role == UserRole.ROLE_DOCTOR && !doctorSignupKey.equals(secretKey)) {
            throw new SecurityException("Access Denied: Invalid Medical Practitioner Registration Key.");
        }

        // 2. Persist Identity Authentication Credentials
        User baseUser = User.builder()
                .fullName(request.get("fullName"))
                .email(email)
                .password(passwordEncoder.encode(request.get("password")))
                .enabled(true)
                .oauth2Provider("INTERNAL")
                .roles(Collections.singleton(role))
                .build();

        User savedUser = userRepository.save(baseUser);

        // 🌟 3. Route Profile Records to Distinct Schema Targets Dynamically
        if (role == UserRole.ROLE_DOCTOR) {
            DoctorProfile doctorProfile = DoctorProfile.builder()
                    .user(savedUser)
                    .department(request.get("department").toUpperCase())
                    .licenseNumber(request.get("licenseNumber"))
                    .isAvailable(true)
                    .build();
            doctorProfileRepository.save(doctorProfile);

        } else if (role == UserRole.ROLE_PATIENT) {
            PatientProfile patientProfile = PatientProfile.builder()
                    .user(savedUser)
                    .age(Integer.parseInt(request.get("age")))
                    .gender(request.get("gender"))
                    .homeAddress(request.get("homeAddress"))
                    .emergencyContact(request.get("emergencyContact"))
                    .identityCardNumber(request.get("identityCardNumber"))
                    .build();
            patientProfileRepository.save(patientProfile);
        }

        return jwtService.generateToken(savedUser);
    }

    public Map<String, String> login(String email, String password) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, password)
        );

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User profile not found."));

        return createAuthResponse(user);
    }

    @Transactional
    public Map<String, String> loginWithGoogle(String googleIdTokenString) {
        try {
            GoogleIdTokenVerifier verifier = new GoogleIdTokenVerifier.Builder(
                    new NetHttpTransport(),
                    GsonFactory.getDefaultInstance()
            )
                    .setAudience(Collections.singletonList(googleClientId))
                    .build();

            GoogleIdToken idToken = verifier.verify(googleIdTokenString);
            if (idToken == null) {
                throw new BadCredentialsException("Invalid or corrupted Google ID Token.");
            }

            GoogleIdToken.Payload payload = idToken.getPayload();
            String email = payload.getEmail();
            String fullName = (String) payload.get("name");
            String googleId = payload.getSubject();

            User user = userRepository.findByOauth2ProviderAndOauth2ProviderId("GOOGLE", googleId)
                    .orElseGet(() -> userRepository.findByEmail(email).map(existingUser -> {
                        existingUser.setOauth2Provider("GOOGLE");
                        existingUser.setOauth2ProviderId(googleId);
                        return userRepository.save(existingUser);
                    }).orElseGet(() -> {
                        User newUser = userRepository.save(User.builder()
                                .email(email)
                                .fullName(fullName)
                                .password(null)
                                .enabled(true)
                                .oauth2Provider("GOOGLE")
                                .oauth2ProviderId(googleId)
                                .roles(Collections.singleton(UserRole.ROLE_PATIENT))
                                .build());

                        // 🌟 Setup default patient profile for Google sign-ins
                        PatientProfile profile = PatientProfile.builder()
                                .user(newUser)
                                .age(0)
                                .gender("UNSPECIFIED")
                                .build();
                        patientProfileRepository.save(profile);
                        return newUser;
                    }));

            return createAuthResponse(user);

        } catch (Exception e) {
            throw new BadCredentialsException("Google OAuth verification failed: " + e.getMessage());
        }
    }

    private Map<String, String> createAuthResponse(User user) {
        String jwtToken = jwtService.generateToken(user);

        Map<String, String> authResponse = new HashMap<>();
        authResponse.put("token", jwtToken);
        authResponse.put("email", user.getEmail());
        authResponse.put("fullName", user.getFullName());
        String roleName = user.getRoles().iterator().next().name();
        authResponse.put("role", roleName);

        // 🌟 Inject specific department metadata for doctors automatically
        if (UserRole.ROLE_DOCTOR.name().equals(roleName)) {
            doctorProfileRepository.findByUserEmail(user.getEmail())
                    .ifPresent(p -> authResponse.put("department", p.getDepartment()));
        }
        return authResponse;
    }
}