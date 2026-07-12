package io.galacto.trafficSL.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import io.galacto.trafficSL.dto.ApiResponse;
import io.galacto.trafficSL.dto.admin.DashboardStatsResponse;
import io.galacto.trafficSL.dto.admin.DistrictCollectionResponse;
import io.galacto.trafficSL.service.AdminDashboardService;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminDashboardService dashboardService;

    public AdminController(AdminDashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    // @GetMapping("/dashboard/stats")
    // public ResponseEntity<?> getDashboardStats() {
    // DashboardStatsResponse stats = dashboardService.getDashboardStats();
    // return ResponseEntity.ok(ApiResponse.ok(stats));
    // }

    // @GetMapping("/dashboard/district-collections")
    // public ResponseEntity<?> getDistrictCollections() {
    // List<DistrictCollectionResponse> collections =
    // dashboardService.getDistrictCollections();
    // return ResponseEntity.ok(ApiResponse.ok(collections));
    // }
}
