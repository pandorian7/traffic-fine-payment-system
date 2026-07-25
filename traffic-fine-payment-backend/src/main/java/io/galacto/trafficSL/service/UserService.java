package io.galacto.trafficSL.service;

import java.util.UUID;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import io.galacto.trafficSL.entity.User;
import io.galacto.trafficSL.exception.ResourceNotFoundException;
import io.galacto.trafficSL.repository.UserRepository;
import io.galacto.trafficSL.security.TrafficSLUserDetails;
import jakarta.persistence.EntityManager;

@Service
public class UserService {

    final UserRepository userRepository;
    private final EntityManager entityManager;

    public UserService(UserRepository userRepository, EntityManager entityManager) {
        this.userRepository = userRepository;
        this.entityManager = entityManager;
    }

    public TrafficSLUserDetails getCurrentUserPrinciple() {
        var authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null) {
            throw new org.springframework.security.authentication.InsufficientAuthenticationException("User is not authenticated");
        }
        var principal = authentication.getPrincipal();
        if (principal instanceof TrafficSLUserDetails) {
            return (TrafficSLUserDetails) principal;
        }
        throw new org.springframework.security.authentication.InsufficientAuthenticationException("User is not authenticated");
    }

    public User getUserReferenceById(UUID userId) {
        User user = entityManager.getReference(User.class, userId);
        return user;
    }

    public User getCurrentUserReference() {
        var principle = getCurrentUserPrinciple();
        return getUserReferenceById(principle.getUserId());
    }

    public User getUserById(UUID userId) {
        var user = userRepository.findById(userId).orElseThrow(() -> new ResourceNotFoundException("user id not found"));

        return user;
    }

    
     
}
