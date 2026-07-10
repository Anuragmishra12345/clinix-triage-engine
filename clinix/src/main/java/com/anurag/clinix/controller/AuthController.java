package com.anurag.clinix.controller;

import com.anurag.clinix.model.UserRole;
import com.anurag.clinix.service.AuthenticationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationService authService;

    /**
     * Endpoint 1: Local Account Registration
     */
    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody Map<String, String> request) {
        String token = authService.register(
                request.get("fullName"),
                request.get("email"),
                request.get("password"),
                UserRole.valueOf(request.get("role").toUpperCase()) // e.g., "ROLE_PATIENT" or "ROLE_DOCTOR"
        );
        return ResponseEntity.ok(token);
    }

    /**
     * Endpoint 2: Local Credential Login
     */
    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@RequestBody Map<String, String> request) {
        Map<String, String> response = authService.login(
                request.get("email"),
                request.get("password")
        );
        return ResponseEntity.ok(response);
    }

    /**
     * Endpoint 3: Google Identity Token Sign-In
     */
    @PostMapping("/google")
    public ResponseEntity<Map<String, String>> loginWithGoogle(@RequestBody Map<String, String> request) {
        String googleIdToken = request.get("idToken");
        if (googleIdToken == null || googleIdToken.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        Map<String, String> response = authService.loginWithGoogle(googleIdToken);
        return ResponseEntity.ok(response);
    }
}