package io.galacto.trafficSL.service;

import java.util.List;
import java.util.UUID;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import io.galacto.trafficSL.dto.fine.FineCreateRequest;
import io.galacto.trafficSL.dto.fine.FineResponse;
import io.galacto.trafficSL.entity.Fine;
import io.galacto.trafficSL.exception.BusinessRuleException;
import io.galacto.trafficSL.exception.ResourceNotFoundException;
import io.galacto.trafficSL.repository.FineRepository;
import io.galacto.trafficSL.repository.UserRepository;
import io.galacto.trafficSL.entity.User;

@Service
public class FineService {

    private final FineRepository fineRepository;
    private final UserRepository userRepository;
    private final UserService userService;
    private final FineCategoryService fineCategoryService;

    public FineService(
            FineRepository fineRepository,
            UserRepository userRepository,
            UserService userService,
            FineCategoryService fineCategoryService) {
        this.fineRepository = fineRepository;
        this.userRepository = userRepository;
        this.userService = userService;
        this.fineCategoryService = fineCategoryService;
    }

    @PreAuthorize("hasRole('ADMIN')")
    public List<FineResponse> getAllFines() {
        return fineRepository.findAll()
                .stream()
                .map(FineResponse::fromEntity)
                .toList();
    }

    @PreAuthorize("hasRole('OFFICER')")
    public List<FineResponse> getFinesByOfficer(UUID officerId) {
        return fineRepository.findByOfficerId(officerId)
                .stream()
                .map(FineResponse::fromEntity)
                .toList();
    }

    @PreAuthorize("hasRole('USER')")
    public List<FineResponse> getFinesByDriver(UUID driverId) {
        return fineRepository.findByDriverId(driverId)
                .stream()
                .map(FineResponse::fromEntity)
                .toList();
    }


    @PreAuthorize("hasRole('OFFICER')")
    public UUID createFine(FineCreateRequest request) {
         var officer = userService.getCurrentUserReference();
         
         User driver;
         if (request.getDriverId() != null) {
              driver = userService.getUserById(request.getDriverId());
         } else if (request.getLicenseNumber() != null && !request.getLicenseNumber().isBlank()) {
              driver = userRepository.findByProfileLicenseNumber(request.getLicenseNumber())
                      .orElseThrow(() -> new ResourceNotFoundException("Driver not found with license number: " + request.getLicenseNumber()));
         } else {
              throw new BusinessRuleException("Either driver_id or license_number must be provided to issue a fine.");
         }

         var fineCategory = fineCategoryService.resolveFineCategory(request.getFineCategory());

         var fine = request.toEntity(driver, fineCategory, officer);

         var saved = fineRepository.save(fine);

         return saved.getReferenceNumber();

    }

    public FineResponse getFineById(Long id) {
        Fine fine = fineRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Fine not found with id: " + id));
        return FineResponse.fromEntity(fine);
    }

    public FineResponse lookupFine(UUID referenceNumber, Long categoryId) {
        Fine fine = fineRepository.findByReferenceNumber(referenceNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Fine not found with referenceNumber: " + referenceNumber));

        // Validate category matches — prevents guessing attacks
        if (!fine.getCategory().getId().equals(categoryId)) {
            throw new BusinessRuleException("Fine reference and category do not match");
        }

        return FineResponse.fromEntity(fine);
    }

    @PreAuthorize("hasRole('OFFICER')")
    public io.galacto.trafficSL.dto.auth.UserProfileResponse lookupDriverByLicense(String licenseNumber) {
        User driver = userRepository.findByProfileLicenseNumber(licenseNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Driver not found with license number: " + licenseNumber));
        return io.galacto.trafficSL.dto.auth.UserProfileResponse.fromEntity(driver);
    }
}
