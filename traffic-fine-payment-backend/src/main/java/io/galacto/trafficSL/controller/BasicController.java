package io.galacto.trafficSL.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import io.galacto.trafficSL.dto.ApiResponse;

@RestController
public class BasicController {

    @GetMapping("/api")
    public ResponseEntity<?> sayHello(Authentication authentication) {
        return ResponseEntity.ok().body(ApiResponse.ok("TrafficSL API is running"));
    }
}
