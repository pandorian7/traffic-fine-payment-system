package io.galacto.trafficSL.dto.payment;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

import io.galacto.trafficSL.entity.Payment;
import io.galacto.trafficSL.entity.PaymentMethod;
import lombok.Builder;
import lombok.Data;

/**
 * Response DTO for Payment entity.
 * Follows the DTO pattern — never exposes JPA entities directly in the API response.
 */
@Data
@Builder
public class PaymentResponse {
    private Long id;
    private UUID transactionReference;
    private UUID fineReferenceNumber;
    private String driverName;
    private String categoryDescription;
    private PaymentMethod paymentMethod;
    private BigDecimal amountPaid;
    private LocalDateTime paidAt;

    public static PaymentResponse fromEntity(Payment payment) {
        return PaymentResponse.builder()
                .id(payment.getId())
                .transactionReference(payment.getTransactionReference())
                .fineReferenceNumber(payment.getFine().getReferenceNumber())
                .driverName(payment.getFine().getDriver().getProfile().getFullName())
                .categoryDescription(payment.getFine().getCategory().getDescription())
                .paymentMethod(payment.getPaymentMethod())
                .amountPaid(payment.getAmountPaid())
                .paidAt(payment.getPaidAt())
                .build();
    }
}
