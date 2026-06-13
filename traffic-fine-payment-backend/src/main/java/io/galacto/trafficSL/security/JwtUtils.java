package io.galacto.trafficSL.security;

import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.stereotype.Component;

import io.galacto.trafficSL.config.AppProperties;
import io.galacto.trafficSL.entity.Role;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtBuilder;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtils {
    private final SecretKey key;
    private final long expirationMs;

    public JwtUtils(AppProperties appProperties) {
        this.key = Keys.hmacShaKeyFor(appProperties.jwtSecret().getBytes());
        this.expirationMs = appProperties.jwtExpiration() * 1000;
    }

    public record JWTClaims(String email, Role role) {}

    public String generateToken(String subject, Role role) {
        Date now = new Date();
        Date exp = new Date(now.getTime() + expirationMs);

        JwtBuilder builder = Jwts.builder()
                .subject(subject)
                .issuedAt(now)
                .expiration(exp)
                .signWith(key);
        
        builder.claim("role", role.name().toLowerCase());

        return builder.compact();
    }

    private Claims parseToken(String token) {
        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public boolean validateToken(String token) {
        try {
            parseToken(token);
            return true;
        } catch (JwtException ex) {
            return false;
        }
    }

    public JWTClaims getClaimsFromToken(String token) {
        Claims claims = parseToken(token);
        String email = claims.getSubject();
        Role role = Role.valueOf(claims.get("role", String.class).toUpperCase());
        return new JWTClaims(email, role);
    }
}
