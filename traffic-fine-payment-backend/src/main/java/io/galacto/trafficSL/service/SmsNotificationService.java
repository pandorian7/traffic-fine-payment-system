package io.galacto.trafficSL.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

/**
 * Service for SMS notifications. Logs notifications to console.
 */
@Service
public class SmsNotificationService {

    private static final Logger log = LoggerFactory.getLogger(SmsNotificationService.class);

    public void sendSms(String phoneNumber, String message) {
        log.info("══════════════════════════════════════");
        log.info("SMS TO: {} | MSG: {}", phoneNumber, message);
        log.info("══════════════════════════════════════");
    }
}
