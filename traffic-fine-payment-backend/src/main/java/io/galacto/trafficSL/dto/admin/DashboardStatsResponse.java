package io.galacto.trafficSL.dto.admin;

import java.math.BigDecimal;

import lombok.Builder;
import lombok.Data;

/**
 * DTO for admin dashboard summary statistics.
 * Aggregates data from multiple repositories — computed in the service layer.
 */
@Data
@Builder
public class DashboardStatsResponse {
    private long totalFinesIssued;
    private BigDecimal totalCollected;
    private long pendingFines;
    private double collectionRate;
}
