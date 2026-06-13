package io.galacto.trafficSL.dto.fine;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * Request DTO for looking up a fine (used by consumer portal and mobile app).
 * Validates input at the controller boundary before reaching the service layer.
 */
@Data
public class FineLookupRequest {

    @NotBlank(message = "Reference number is required")
    private String referenceNumber;

    @NotNull(message = "Category ID is required")
    private Long categoryId;
}
