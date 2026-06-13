package io.galacto.trafficSL.service;

/**
 * Service interface for SMS notifications.
 * Follows Open/Closed Principle — new notification channels (email, push)
 * can be added as new implementations without modifying existing code.
 *
 * Follows Dependency Inversion — the PaymentService depends on this abstraction,
 * not on a concrete SMS provider (Twilio, Dialog, etc.).
 */
public interface SmsNotificationService {

    /**
     * Send an SMS notification to the given phone number.
     *
     * @param phoneNumber recipient phone number (e.g., +94771234567)
     * @param message     the SMS body
     */
    void sendSms(String phoneNumber, String message);
}
