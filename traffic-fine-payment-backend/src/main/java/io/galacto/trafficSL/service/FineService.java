package io.galacto.trafficSL.service;

import java.util.List;
import java.util.UUID;

import io.galacto.trafficSL.dto.fine.FineResponse;

/**
 * Service interface for Fine operations.
 * Follows Dependency Inversion Principle — controllers depend on this abstraction,
 * not the concrete implementation.
 */
public interface FineService {

    /**
     * Retrieve all fines.
     */
    List<FineResponse> getAllFines();

    /**
     * Retrieve a fine by its ID.
     */
    FineResponse getFineById(Long id);

    /**
     * Look up a fine by reference number and category ID.
     * Used by the consumer portal and mobile app for payment flow.
     */
    FineResponse lookupFine(UUID referenceNumber, Long categoryId);
}
