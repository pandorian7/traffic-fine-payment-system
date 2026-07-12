package io.galacto.trafficSL.controller;

import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import io.galacto.trafficSL.dto.ApiResponse;
import io.galacto.trafficSL.entity.District;

@RestController
@RequestMapping("/api/districts")
public class DistrictController {

    private Map<String, List<String>> districts;

    public DistrictController() {
    this.districts = Arrays.stream(District.values())
            .collect(Collectors.groupingBy(
                    district -> district.getProvince().name().toLowerCase(),
                    LinkedHashMap::new,
                    Collectors.mapping(
                            district -> district.name().toLowerCase(),
                            Collectors.toList()
                    )
            ));
}
    
    @GetMapping
    public ResponseEntity<?> GetAllDistricts() {
        return ResponseEntity.ok(ApiResponse.ok(districts));
    }
}
