package io.galacto.trafficSL.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import io.galacto.trafficSL.dto.ApiResponse;
import io.galacto.trafficSL.dto.auth.AuthRegisterRequest;
import io.galacto.trafficSL.repository.UserRepository;
import io.galacto.trafficSL.service.AuthService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth/")
public class AuthController {

    final private UserRepository userRepository;
    final private AuthService authService;


    public AuthController(UserRepository userRepository, AuthService authService) {
        this.userRepository = userRepository;
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody AuthRegisterRequest req) {
        if (userRepository.existsByEmail(req.getEmail())) {
            return ResponseEntity.badRequest().body(ApiResponse.failed("Email already in use"));
        }

        authService.register(req);

        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok("Registration successful"));
    }
}
