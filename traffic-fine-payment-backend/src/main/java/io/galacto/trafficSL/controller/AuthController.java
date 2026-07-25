package io.galacto.trafficSL.controller;

import org.springframework.core.env.Environment;
import org.springframework.core.env.Profiles;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import io.galacto.trafficSL.config.AppProperties;
import io.galacto.trafficSL.dto.ApiResponse;
import io.galacto.trafficSL.dto.auth.AuthLoginRequest;
import io.galacto.trafficSL.dto.auth.AuthRegisterRequest;
import io.galacto.trafficSL.dto.auth.UserProfileResponse;
import io.galacto.trafficSL.entity.User;
import io.galacto.trafficSL.repository.UserRepository;
import io.galacto.trafficSL.service.AuthService;
import io.galacto.trafficSL.service.UserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;

@RestController
@RequestMapping("/api/auth/")
public class AuthController {

    final private UserRepository userRepository;
    final private AuthService authService;
    private final Environment environment;
    private final AppProperties appProperties;
    private final UserService userService;

    public AuthController(UserRepository userRepository, AuthService authService, Environment environment,
            AppProperties appProperties, UserService userService) {
        this.userRepository = userRepository;
        this.authService = authService;
        this.environment = environment;
        this.appProperties = appProperties;
        this.userService = userService;
    }

    private ResponseCookie.ResponseCookieBuilder baseCookie(String value) {
        boolean isDev = environment.acceptsProfiles(Profiles.of("dev"));

        return ResponseCookie.from("access_token", value)
                .httpOnly(true)
                .path("/")
                .sameSite(isDev ? "Lax" : "None")
                .secure(!isDev);
    }

    private ResponseCookie createTokenCookie(String token) {
        return baseCookie(token)
                .maxAge(appProperties.jwtExpiration())
                .build();
    }

    private ResponseCookie createDeleteTokenCookie() {
        return baseCookie("")
                .maxAge(0)
                .build();
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody AuthRegisterRequest req) {
        if (userRepository.existsByEmail(req.getEmail())) {
            return ResponseEntity.badRequest().body(ApiResponse.failed("Email already in use"));
        }

        authService.register(req);

        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok("Registration successful"));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody AuthLoginRequest req) {

        String token = authService.login(req);

        ResponseCookie cookie = createTokenCookie(token);

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString()).body(ApiResponse.ok());
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        ResponseCookie cookie = createDeleteTokenCookie();

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(ApiResponse.ok());
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser() {
        User user = userService.getUserById(userService.getCurrentUserPrinciple().getUserId());
        return ResponseEntity.ok(ApiResponse.ok(UserProfileResponse.fromEntity(user)));
    }
}
