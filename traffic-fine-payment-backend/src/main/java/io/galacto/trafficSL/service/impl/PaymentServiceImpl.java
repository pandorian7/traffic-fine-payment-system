package io.galacto.trafficSL.service.impl;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import io.galacto.trafficSL.dto.payment.PaymentRequest;
import io.galacto.trafficSL.dto.payment.PaymentResponse;
import io.galacto.trafficSL.entity.Fine;
import io.galacto.trafficSL.entity.FineStatus;
import io.galacto.trafficSL.entity.Payment;
import io.galacto.trafficSL.entity.PaymentMethod;
import io.galacto.trafficSL.exception.BusinessRuleException;
import io.galacto.trafficSL.exception.ResourceNotFoundException;
import io.galacto.trafficSL.repository.FineRepository;
import io.galacto.trafficSL.repository.PaymentRepository;
import io.galacto.trafficSL.service.PaymentService;
import io.galacto.trafficSL.service.SmsNotificationService;
import jakarta.transaction.Transactional;

/**
 * Implementation of PaymentService.
 * Orchestrates the payment flow: validate → pay → update fine → notify officer.
 * Uses @Transactional to ensure atomicity (all-or-nothing).
 */
@Service
public class PaymentServiceImpl implements PaymentService {

    private final FineRepository fineRepository;
    private final PaymentRepository paymentRepository;
    private final SmsNotificationService smsNotificationService;

    public PaymentServiceImpl(
            FineRepository fineRepository,
            PaymentRepository paymentRepository,
            SmsNotificationService smsNotificationService) {
        this.fineRepository = fineRepository;
        this.paymentRepository = paymentRepository;
        this.smsNotificationService = smsNotificationService;
    }

    @Override
    @Transactional
    public PaymentResponse processPayment(PaymentRequest request) {
        UUID referenceNumber = UUID.fromString(request.getReferenceNumber());

        // 1. Find the fine
        Fine fine = fineRepository.findByReferenceNumber(referenceNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Fine", "referenceNumber", referenceNumber));

        // 2. Validate category matches
        if (!fine.getCategory().getId().equals(request.getCategoryId())) {
            throw new BusinessRuleException("Fine reference and category do not match");
        }

        // 3. Validate fine is payable
        if (fine.getStatus() == FineStatus.PAID) {
            throw new BusinessRuleException("This fine has already been paid");
        }
        if (fine.getStatus() == FineStatus.EXPIRED) {
            throw new BusinessRuleException("This fine has expired and cannot be paid online");
        }

        // 4. Parse and validate payment method
        PaymentMethod paymentMethod;
        try {
            paymentMethod = PaymentMethod.valueOf(request.getPaymentMethod().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BusinessRuleException("Invalid payment method. Allowed: MOBILE, WEB");
        }

        // 5. Create payment record
        Payment payment = Payment.builder()
                .fine(fine)
                .paymentMethod(paymentMethod)
                .amountPaid(fine.getAmount())
                .build();

        paymentRepository.save(payment);

        // 6. Update fine status to PAID
        fine.setStatus(FineStatus.PAID);
        fineRepository.save(fine);

        // 7. Send SMS notification to the issuing officer
        String officerPhone = fine.getOfficer().getProfile().getPhoneNumber();
        String driverName = fine.getDriver().getProfile().getFullName();
        String smsMessage = String.format(
                "TrafficSL: Fine %s for %s has been paid (Rs. %s via %s). License can be returned.",
                fine.getReferenceNumber().toString().substring(0, 8),
                driverName,
                fine.getAmount().toPlainString(),
                paymentMethod.name()
        );
        smsNotificationService.sendSms(officerPhone, smsMessage);

        return PaymentResponse.fromEntity(payment);
    }

    @Override
    public List<PaymentResponse> getAllPayments() {
        return paymentRepository.findAll()
                .stream()
                .map(PaymentResponse::fromEntity)
                .toList();
    }
}
