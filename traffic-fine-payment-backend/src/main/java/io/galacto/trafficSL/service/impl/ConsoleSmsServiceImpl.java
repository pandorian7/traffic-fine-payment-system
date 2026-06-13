package io.galacto.trafficSL.service.impl;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import io.galacto.trafficSL.service.SmsNotificationService;

/**
 * Console-based SMS notification implementation for development/demo purposes.
 * In production, this would be swapped with a TwilioSmsService or DialogSmsService
 * without changing any dependent code (Open/Closed Principle).
 *
 * The swap is done via Spring profiles:
 *   - @Profile("dev")  → ConsoleSmsService (this)
 *   - @Profile("prod") → TwilioSmsService
 */
@Service
public class ConsoleSmsServiceImpl implements SmsNotificationService {

    private static final Logger log = LoggerFactory.getLogger(ConsoleSmsServiceImpl.class);

    @Override
    public void sendSms(String phoneNumber, String message) {
        log.info("═══════════════════════════════════════════");
        log.info("📱 SMS NOTIFICATION");
        log.info("To:      {}", phoneNumber);
        log.info("Message: {}", message);
        log.info("═══════════════════════════════════════════");
    }
}
