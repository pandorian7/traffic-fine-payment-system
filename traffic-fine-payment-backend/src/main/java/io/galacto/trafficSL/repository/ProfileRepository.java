package io.galacto.trafficSL.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import io.galacto.trafficSL.entity.Profile;

public interface ProfileRepository extends JpaRepository<Profile, UUID> {
}
