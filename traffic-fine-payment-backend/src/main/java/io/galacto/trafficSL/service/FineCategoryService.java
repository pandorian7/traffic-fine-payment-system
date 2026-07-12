package io.galacto.trafficSL.service;

import org.springframework.stereotype.Service;

import io.galacto.trafficSL.entity.FineCategory;
import io.galacto.trafficSL.exception.ResourceNotFoundException;
import io.galacto.trafficSL.repository.FineCategoryRepository;

@Service
public class FineCategoryService {
    final FineCategoryRepository fineCategoryRepository;

    public FineCategoryService(FineCategoryRepository fineCategoryRepository) {
        this.fineCategoryRepository = fineCategoryRepository;
    }

    public FineCategory resolveFineCategory(String category) {
        var categoryOpt = fineCategoryRepository.findByCategory(category);
        if (categoryOpt.isEmpty()) {
            throw new ResourceNotFoundException(String.format("%s is not a valid fine category", category));
        }
        return categoryOpt.get();
    }
}
