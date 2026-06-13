package io.galacto.trafficSL.repository;

import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import io.galacto.trafficSL.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    Optional<Payment> findByTransactionReference(UUID transactionReference);
    Optional<Payment> findByFineId(Long fineId);
}
