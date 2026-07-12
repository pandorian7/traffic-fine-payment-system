package io.galacto.trafficSL.controller;

import io.galacto.trafficSL.dto.auth.UserProfileResponse;
import io.galacto.trafficSL.entity.User;
import io.galacto.trafficSL.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/me")
    public UserProfileResponse me(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow();

        return UserProfileResponse.builder()
                .email(user.getEmail())
                .fullName(user.getProfile().getFullName())
                .phoneNumber(user.getProfile().getPhoneNumber())
                .role(user.getRole().name())
                .build();
    }
}