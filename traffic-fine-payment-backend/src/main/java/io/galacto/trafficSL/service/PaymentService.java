package io.galacto.trafficSL.service;

import java.util.List;

import io.galacto.trafficSL.dto.payment.PaymentRequest;
import io.galacto.trafficSL.dto.payment.PaymentResponse;

public interface PaymentService {
    PaymentResponse processPayment(PaymentRequest request);
    List<PaymentResponse> getAllPayments();
}
