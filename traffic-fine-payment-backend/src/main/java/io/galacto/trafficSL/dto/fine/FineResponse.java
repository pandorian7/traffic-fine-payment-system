package io.galacto.trafficSL.dto.fine;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

import io.galacto.trafficSL.entity.Fine;
import io.galacto.trafficSL.entity.FineStatus;
import io.galacto.trafficSL.entity.Province;
import lombok.Builder;
import lombok.Data;

/**
 * Response DTO for Fine entity.
 * Follows the DTO pattern to decouple the API contract from the internal entity model.
 */
@Data
@Builder
public class FineResponse {
    private Long id;
    private UUID referenceNumber;
    private String vehicleNumber;
    private String driverName;
    private String driverPhone;
    private String categoryCode;
    private String categoryDescription;
    private String officerName;
    private String officerBadgeNumber;
    private String districtName;
    private String provinceName;
    private Double amount;
    private FineStatus status;
    private LocalDateTime issuedAt;
    private LocalDateTime dueAt;

    /**
     * Factory method — maps entity to DTO.
     * Encapsulates the transformation logic in one place (Single Responsibility).
     */
    public static FineResponse fromEntity(Fine fine) {
        var builder = FineResponse.builder()
                .id(fine.getId())
                .referenceNumber(fine.getReferenceNumber())
                .vehicleNumber(fine.getVehicleNumber())
                .driverName(fine.getDriver().getProfile().getFullName())
                .driverPhone(fine.getDriver().getProfile().getPhoneNumber())
                .categoryCode(fine.getCategory().getCategory())
                .categoryDescription(fine.getCategory().getDescription())
                .officerName(fine.getOfficer().getProfile().getFullName())
                .officerBadgeNumber(fine.getOfficer().getProfile().getBadgeNumber())
                .amount(fine.getAmount())
                .status(fine.getStatus())
                .issuedAt(fine.getIssuedAt())
                .dueAt(fine.getDueAt());

        if (fine.getDistrict() != null) {
            builder.districtName(fine.getDistrict().toString().toLowerCase());
            builder.provinceName(fine.getDistrict().getProvince().toString().toLowerCase());
        }

        return builder.build();
    }
}
