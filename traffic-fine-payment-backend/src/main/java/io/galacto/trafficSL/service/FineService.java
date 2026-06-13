package io.galacto.trafficSL.service;

import java.util.List;
import java.util.UUID;

import io.galacto.trafficSL.dto.fine.FineResponse;

public interface FineService {
    List<FineResponse> getAllFines();
    FineResponse getFineById(Long id);
    FineResponse lookupFine(UUID referenceNumber, Long categoryId);
}
