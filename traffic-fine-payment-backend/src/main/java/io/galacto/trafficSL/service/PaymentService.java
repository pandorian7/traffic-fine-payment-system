package io.galacto.trafficSL.service;

import java.util.List;

import io.galacto.trafficSL.dto.payment.PaymentRequest;
import io.galacto.trafficSL.dto.payment.PaymentResponse;

/**
 * Service interface for Payment operations.
 * Follows Dependency Inversion Principle.
 */
public interface PaymentService {

    /**
     * Process a fine payment. Validates fine status, creates payment record,
     * updates fine status, and triggers SMS notification.
     */
    PaymentResponse processPayment(PaymentRequest request);

    /**
     * Retrieve all payments.
     */
    List<PaymentResponse> getAllPayments();
}
