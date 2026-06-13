package io.galacto.trafficSL.service.impl;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import io.galacto.trafficSL.dto.fine.FineResponse;
import io.galacto.trafficSL.entity.Fine;
import io.galacto.trafficSL.exception.BusinessRuleException;
import io.galacto.trafficSL.exception.ResourceNotFoundException;
import io.galacto.trafficSL.repository.FineRepository;
import io.galacto.trafficSL.service.FineService;

/**
 * Implementation of FineService.
 * Contains business logic for fine operations, delegates data access to repositories.
 */
@Service
public class FineServiceImpl implements FineService {

    private final FineRepository fineRepository;

    public FineServiceImpl(FineRepository fineRepository) {
        this.fineRepository = fineRepository;
    }

    @Override
    public List<FineResponse> getAllFines() {
        return fineRepository.findAll()
                .stream()
                .map(FineResponse::fromEntity)
                .toList();
    }

    @Override
    public FineResponse getFineById(Long id) {
        Fine fine = fineRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Fine", "id", id));
        return FineResponse.fromEntity(fine);
    }

    @Override
    public FineResponse lookupFine(UUID referenceNumber, Long categoryId) {
        Fine fine = fineRepository.findByReferenceNumber(referenceNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Fine", "referenceNumber", referenceNumber));

        // Validate category matches — prevents guessing attacks
        if (!fine.getCategory().getId().equals(categoryId)) {
            throw new BusinessRuleException("Fine reference and category do not match");
        }

        return FineResponse.fromEntity(fine);
    }
}
