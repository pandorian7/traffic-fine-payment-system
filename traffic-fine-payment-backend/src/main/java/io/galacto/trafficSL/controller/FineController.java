package io.galacto.trafficSL.controller;

import java.util.Collections;
import java.util.List;
import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import io.galacto.trafficSL.dto.ApiResponse;
import io.galacto.trafficSL.dto.fine.FineCreateRequest;
import io.galacto.trafficSL.dto.fine.FineLookupRequest;
import io.galacto.trafficSL.dto.fine.FineResponse;
import io.galacto.trafficSL.security.TrafficSLUserDetails;
import io.galacto.trafficSL.service.FineService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/fines")
public class FineController {

    private final FineService fineService;

    public FineController(FineService fineService) {
        this.fineService = fineService;
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllFines() {
        List<FineResponse> fines = fineService.getAllFines();
        return ResponseEntity.ok(ApiResponse.ok(fines));
    }

    @GetMapping("/issued")
    @PreAuthorize("hasRole('OFFICER')")
    public ResponseEntity<?> getFinesIssuedByMe(@AuthenticationPrincipal TrafficSLUserDetails uds) {
        List<FineResponse> fines = fineService.getFinesByOfficer(uds.getUserId());
        return ResponseEntity.ok(ApiResponse.ok(fines));
    }

    @GetMapping("/my-fines")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> getMyFines(@AuthenticationPrincipal TrafficSLUserDetails uds) {
        List<FineResponse> fines = fineService.getFinesByDriver(uds.getUserId());
        return ResponseEntity.ok(ApiResponse.ok(fines));
    }


    @GetMapping("/{id}")
    @PreAuthorize("hasRole('OFFICER')")
    public ResponseEntity<?> getFineById(@PathVariable Long id) {
        FineResponse fine = fineService.getFineById(id);
        return ResponseEntity.ok(ApiResponse.ok(fine));
    }

    @PostMapping
    @PreAuthorize("hasRole('OFFICER')")
    public ResponseEntity<?> createFine(@Valid @RequestBody FineCreateRequest request) {

        UUID referenceId = fineService.createFine(request);

        return ResponseEntity.ok(ApiResponse.ok(Collections.singletonMap("reference_id", referenceId)));
    }

    @PostMapping("/lookup")
    public ResponseEntity<?> lookupFine(@Valid @RequestBody FineLookupRequest request) {
        FineResponse fine = fineService.lookupFine(
                UUID.fromString(request.getReferenceNumber()),
                request.getCategoryId());
        return ResponseEntity.ok(ApiResponse.ok(fine));
    }

    @GetMapping("/driver-lookup")
    @PreAuthorize("hasRole('OFFICER')")
    public ResponseEntity<?> lookupDriverByLicense(@RequestParam String licenseNumber) {
        var driverProfile = fineService.lookupDriverByLicense(licenseNumber);
        return ResponseEntity.ok(ApiResponse.ok(driverProfile));
    }
}
