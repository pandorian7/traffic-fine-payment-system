package io.galacto.trafficSL.service;

import java.util.List;

import io.galacto.trafficSL.dto.admin.DashboardStatsResponse;
import io.galacto.trafficSL.dto.admin.DistrictCollectionResponse;

/**
 * Service interface for Admin Dashboard analytics.
 * Aggregates data across multiple repositories for reporting.
 * Follows Interface Segregation — admin-specific operations are separate from CRUD operations.
 */
public interface AdminDashboardService {

    /**
     * Get aggregate dashboard statistics (total fines, collections, etc.)
     */
    DashboardStatsResponse getDashboardStats();

    /**
     * Get fine collection breakdown by district.
     */
    List<DistrictCollectionResponse> getDistrictCollections();
}
