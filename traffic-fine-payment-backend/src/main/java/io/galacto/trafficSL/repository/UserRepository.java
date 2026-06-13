package io.galacto.trafficSL.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import io.galacto.trafficSL.entity.User;

public interface UserRepository extends JpaRepository<User, UUID> {
    boolean existsByEmail(String email);
}