package io.galacto.trafficSL.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import io.galacto.trafficSL.entity.District;

import java.util.List;

public interface DistrictRepository extends JpaRepository<District, Long> {
    List<District> findByProvinceId(Long provinceId);
}
