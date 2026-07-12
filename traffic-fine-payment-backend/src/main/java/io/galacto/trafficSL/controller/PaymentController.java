package io.galacto.trafficSL.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import io.galacto.trafficSL.dto.ApiResponse;
import io.galacto.trafficSL.dto.payment.PaymentRequest;
import io.galacto.trafficSL.dto.payment.PaymentResponse;
import io.galacto.trafficSL.service.PaymentService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    // @PostMapping
    // public ResponseEntity<?> processPayment(@Valid @RequestBody PaymentRequest
    // request) {
    // PaymentResponse payment = paymentService.processPayment(request);
    // return ResponseEntity.ok(ApiResponse.ok("Payment processed successfully",
    // payment));
    // }

    // @GetMapping
    // @PreAuthorize("hasRole('ADMIN')")
    // public ResponseEntity<?> getAllPayments() {
    // List<PaymentResponse> payments = paymentService.getAllPayments();
    // return ResponseEntity.ok(ApiResponse.ok(payments));
    // }
}
