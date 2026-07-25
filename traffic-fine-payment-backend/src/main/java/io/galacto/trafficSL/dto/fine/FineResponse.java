package io.galacto.trafficSL.dto.fine;

import java.time.LocalDateTime;
import java.util.UUID;

import io.galacto.trafficSL.entity.Fine;
import io.galacto.trafficSL.entity.FineStatus;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class FineResponse {
    private UUID referenceNumber;
    private String vehicleNumber;
    private String driverName;
    private String driverPhone;
    private String driverLicenseNumber;
    private String category;
    private Long categoryId;
    private String categoryDescription;
    private String officerName;
    private String officerBadgeNumber;
    private String districtName;
    private String provinceName;
    private Double amount;
    private FineStatus status;
    private LocalDateTime issuedAt;
    private LocalDateTime dueAt;

    public static FineResponse fromEntity(Fine fine) {
        var builder = FineResponse.builder()
                .referenceNumber(fine.getReferenceNumber())
                .vehicleNumber(fine.getVehicleNumber())
                .driverName(fine.getDriver().getProfile().getFullName())
                .driverPhone(fine.getDriver().getProfile().getPhoneNumber())
                .driverLicenseNumber(fine.getDriver().getProfile() != null ? fine.getDriver().getProfile().getLicenseNumber() : null)

                .category(fine.getCategory().getCategory())
                .categoryId(fine.getCategory().getId())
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
