package io.galacto.trafficSL.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import io.galacto.trafficSL.dto.ApiResponse;
import io.galacto.trafficSL.dto.fine.FineLookupRequest;
import io.galacto.trafficSL.dto.fine.FineResponse;
import io.galacto.trafficSL.service.FineService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/fines")
public class FineController {

    private final FineService fineService;

    public FineController(FineService fineService) {
        this.fineService = fineService;
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllFines() {
        List<FineResponse> fines = fineService.getAllFines();
        return ResponseEntity.ok(ApiResponse.ok(fines));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('OFFICER')")
    public ResponseEntity<?> getFineById(@PathVariable Long id) {
        FineResponse fine = fineService.getFineById(id);
        return ResponseEntity.ok(ApiResponse.ok(fine));
    }

    @PostMapping("/lookup")
    public ResponseEntity<?> lookupFine(@Valid @RequestBody FineLookupRequest request) {
        FineResponse fine = fineService.lookupFine(
                UUID.fromString(request.getReferenceNumber()),
                request.getCategoryId()
        );
        return ResponseEntity.ok(ApiResponse.ok(fine));
    }
}
