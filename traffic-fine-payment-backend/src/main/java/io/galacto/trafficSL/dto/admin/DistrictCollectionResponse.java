package io.galacto.trafficSL.dto.admin;

import java.math.BigDecimal;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

/**
 * DTO for district-wise fine collection breakdown.
 * Used by the admin dashboard to display per-district performance.
 */
@Data
@Builder
@AllArgsConstructor
public class DistrictCollectionResponse {
    private String districtName;
    private String provinceName;
    private long totalFines;
    private BigDecimal totalCollected;
    private BigDecimal pendingAmount;
    private double collectionRate;
}
