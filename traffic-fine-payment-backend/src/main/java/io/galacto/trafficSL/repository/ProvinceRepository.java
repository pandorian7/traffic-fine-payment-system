package io.galacto.trafficSL.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import io.galacto.trafficSL.entity.Province;

public interface ProvinceRepository extends JpaRepository<Province, Long> {
}
