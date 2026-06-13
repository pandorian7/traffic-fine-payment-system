package io.galacto.trafficSL.service.impl;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import io.galacto.trafficSL.dto.admin.DashboardStatsResponse;
import io.galacto.trafficSL.dto.admin.DistrictCollectionResponse;
import io.galacto.trafficSL.entity.Fine;
import io.galacto.trafficSL.entity.FineStatus;
import io.galacto.trafficSL.repository.FineRepository;
import io.galacto.trafficSL.repository.PaymentRepository;
import io.galacto.trafficSL.service.AdminDashboardService;

/**
 * Implementation of AdminDashboardService.
 * Aggregates data from Fine and Payment repositories for admin analytics.
 * Demonstrates the Service Layer pattern — business logic is centralized here,
 * not scattered across controllers.
 */
@Service
public class AdminDashboardServiceImpl implements AdminDashboardService {

    private final FineRepository fineRepository;
    private final PaymentRepository paymentRepository;

    public AdminDashboardServiceImpl(FineRepository fineRepository, PaymentRepository paymentRepository) {
        this.fineRepository = fineRepository;
        this.paymentRepository = paymentRepository;
    }

    @Override
    public DashboardStatsResponse getDashboardStats() {
        long totalFines = fineRepository.count();
        long pendingFines = fineRepository.countByStatus(FineStatus.PENDING);

        BigDecimal totalCollected = paymentRepository.findAll()
                .stream()
                .map(p -> p.getAmountPaid())
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        double collectionRate = totalFines > 0
                ? ((double) (totalFines - pendingFines) / totalFines) * 100.0
                : 0.0;

        return DashboardStatsResponse.builder()
                .totalFinesIssued(totalFines)
                .totalCollected(totalCollected)
                .pendingFines(pendingFines)
                .collectionRate(Math.round(collectionRate * 10.0) / 10.0)
                .build();
    }

    @Override
    public List<DistrictCollectionResponse> getDistrictCollections() {
        List<Fine> allFines = fineRepository.findAll();

        // Group fines by district
        Map<String, List<Fine>> byDistrict = allFines.stream()
                .filter(f -> f.getDistrict() != null)
                .collect(Collectors.groupingBy(f -> f.getDistrict().getName()));

        return byDistrict.entrySet().stream()
                .map(entry -> {
                    String districtName = entry.getKey();
                    List<Fine> fines = entry.getValue();

                    String provinceName = fines.get(0).getDistrict().getProvince().getName();
                    long totalFineCount = fines.size();

                    BigDecimal totalCollected = fines.stream()
                            .filter(f -> f.getStatus() == FineStatus.PAID)
                            .map(Fine::getAmount)
                            .reduce(BigDecimal.ZERO, BigDecimal::add);

                    BigDecimal pendingAmount = fines.stream()
                            .filter(f -> f.getStatus() == FineStatus.PENDING)
                            .map(Fine::getAmount)
                            .reduce(BigDecimal.ZERO, BigDecimal::add);

                    BigDecimal totalAmount = fines.stream()
                            .map(Fine::getAmount)
                            .reduce(BigDecimal.ZERO, BigDecimal::add);

                    double rate = totalAmount.compareTo(BigDecimal.ZERO) > 0
                            ? totalCollected.divide(totalAmount, 4, RoundingMode.HALF_UP)
                                    .multiply(BigDecimal.valueOf(100)).doubleValue()
                            : 0.0;

                    return DistrictCollectionResponse.builder()
                            .districtName(districtName)
                            .provinceName(provinceName)
                            .totalFines(totalFineCount)
                            .totalCollected(totalCollected)
                            .pendingAmount(pendingAmount)
                            .collectionRate(Math.round(rate * 10.0) / 10.0)
                            .build();
                })
                .sorted((a, b) -> b.getTotalCollected().compareTo(a.getTotalCollected()))
                .toList();
    }
}
