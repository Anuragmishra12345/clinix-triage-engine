package com.anurag.clinix.service;

import com.anurag.clinix.model.User;
import com.anurag.clinix.model.UserRole;
import com.anurag.clinix.repository.UserRepository;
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
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    @Value("${google.client.id}")
    private String googleClientId;


    @Transactional
    public String register(String fullName, String email, String rawPassword, UserRole role) {
        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("An account with this email address already exists.");
        }

        User user = User.builder()
                .fullName(fullName)
                .email(email)
                .password(passwordEncoder.encode(rawPassword))
                .enabled(true)
                .oauth2Provider("INTERNAL")
                .roles(Collections.singleton(role))
                .build();

        userRepository.save(user);

        return jwtService.generateToken(user);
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
                        User newUser = User.builder()
                                .email(email)
                                .fullName(fullName)
                                .password(null)
                                .enabled(true)
                                .oauth2Provider("GOOGLE")
                                .oauth2ProviderId(googleId)
                                .roles(Collections.singleton(UserRole.ROLE_PATIENT))
                                .build();
                        return userRepository.save(newUser);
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
        authResponse.put("role", user.getRoles().iterator().next().name());
        return authResponse;
    }
}