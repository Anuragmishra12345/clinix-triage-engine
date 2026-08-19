package com.anurag.clinix.security;

import com.anurag.clinix.model.User;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class JwtService {
    private static final String SECRET_STRING = "5367566B59703373367639792F423F4528482B4D6251655468576D5A71347437";
    private final SecretKey key = Keys.hmacShaKeyFor(SECRET_STRING.getBytes(StandardCharsets.UTF_8));
    private static final long EXPIRATION_TIME_MS = 86_400_000;

    public String generateToken(User user) {
        Map<String, Object> claims = new HashMap<>();

        String rolesString = user.getRoles().stream()
                .map(Enum::name)
                .collect(Collectors.joining(","));

        claims.put("roles", rolesString);
        claims.put("fullName", user.getFullName());

        return Jwts.builder()
                .claims(claims)
                .subject(user.getEmail())
                .issuedAt(new Date(System.currentTimeMillis()))
                .expiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME_MS))
                .signWith(key)
                .compact();
    }

    public String extractEmail(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    public String extractRoles(String token) {
        return extractClaim(token, claims -> claims.get("roles", String.class));
    }

    public boolean isTokenValid(String token, String userEmail) {
        try {
            final String extractedEmail = extractEmail(token);
            boolean emailMatches = extractedEmail.equals(userEmail);

            // Let's parse expiration explicitly without hiding errors
            boolean expired = extractClaim(token, Claims::getExpiration).before(new Date());

            return (emailMatches && !expired);
        } catch (io.jsonwebtoken.ExpiredJwtException e) {
            System.out.println("❌ SECURITY VERIFICATION ALERT: Token is explicitly expired!");
            return false;
        } catch (Exception e) {
            System.out.println("❌ SECURITY VERIFICATION ALERT: Token validation failed: " + e.getMessage());
            return false;
        }
    }

    private boolean isTokenExpired(String token) {
        try {
            return extractClaim(token, Claims::getExpiration).before(new Date());
        } catch (ExpiredJwtException e) {
            return true; // Safe fallback interception
        }
    }

    private <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
        return claimsResolver.apply(claims);
    }
}