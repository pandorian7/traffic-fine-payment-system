package io.galacto.trafficSL.dto.payment;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * Request DTO for processing a fine payment.
 * Contains the fine reference and payment method — amount is derived from the fine itself
 * to prevent tampering (security by design).
 */
@Data
public class PaymentRequest {

    @NotBlank(message = "Fine reference number is required")
    private String referenceNumber;

    @NotNull(message = "Category ID is required")
    private Long categoryId;

    @NotBlank(message = "Payment method is required")
    private String paymentMethod;
}
