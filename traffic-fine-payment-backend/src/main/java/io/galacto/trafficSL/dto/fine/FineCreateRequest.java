package io.galacto.trafficSL.dto.fine;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;
import java.util.UUID;

import io.galacto.trafficSL.entity.District;
import io.galacto.trafficSL.entity.Fine;
import io.galacto.trafficSL.entity.FineCategory;
import io.galacto.trafficSL.entity.User;

@Data
public class FineCreateRequest {

    @NotBlank(message = "vehicle_number is required")
    private String vehicleNumber;

    @org.hibernate.validator.constraints.UUID(message = "valid UUID required")
    private String driverId;

    private String licenseNumber;

    public UUID getDriverId() {
        return driverId != null ? UUID.fromString(driverId) : null;
    }

    @NotNull(message = "fine_category is required")
    private String fineCategory;

    @NotNull(message = "district is required")
    private District district;

    private Double longitude;

    private Double latitude;

    @NotNull(message = "amount is required")
    @Positive(message = "amount must be greater than 0")
    private Long amount;

    @NotNull(message = "due_at is required")
    private LocalDateTime dueAt;

    public Fine toEntity(
            User driver,
            FineCategory category,
            User officer) {
                
        return Fine.builder()
                .vehicleNumber(vehicleNumber)
                .driver(driver)
                .category(category)
                .officer(officer)
                .district(district)
                .longitude(longitude)
                .latitude(latitude)
                .amount(amount)
                .dueAt(dueAt)
                .build();
    }
}
