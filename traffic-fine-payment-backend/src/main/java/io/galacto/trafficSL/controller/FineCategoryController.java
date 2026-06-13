package io.galacto.trafficSL.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import io.galacto.trafficSL.dto.ApiResponse;
import io.galacto.trafficSL.entity.FineCategory;
import io.galacto.trafficSL.repository.FineCategoryRepository;

@RestController
@RequestMapping("/api/categories")
public class FineCategoryController {

    private final FineCategoryRepository categoryRepository;

    public FineCategoryController(FineCategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @GetMapping
    public ResponseEntity<?> getAllCategories() {
        List<FineCategory> categories = categoryRepository.findAll();
        return ResponseEntity.ok(ApiResponse.ok(categories));
    }
}
