package io.galacto.trafficSL.service;

import java.util.List;

import io.galacto.trafficSL.dto.admin.DashboardStatsResponse;
import io.galacto.trafficSL.dto.admin.DistrictCollectionResponse;

public interface AdminDashboardService {
    DashboardStatsResponse getDashboardStats();
    List<DistrictCollectionResponse> getDistrictCollections();
}
