package io.galacto.trafficSL.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import io.galacto.trafficSL.entity.Fine;
import io.galacto.trafficSL.entity.FineStatus;

public interface FineRepository extends JpaRepository<Fine, Long> {
    Optional<Fine> findByReferenceNumber(UUID referenceNumber);
    List<Fine> findByStatus(FineStatus status);
    List<Fine> findByDriverId(UUID driverId);
    List<Fine> findByOfficerId(UUID officerId);
    long countByStatus(FineStatus status);
}
