package io.galacto.trafficSL.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import io.galacto.trafficSL.entity.FineCategory;

public interface FineCategoryRepository extends JpaRepository<FineCategory, Long> {
    Optional<FineCategory> findByCategory(String category);
}
