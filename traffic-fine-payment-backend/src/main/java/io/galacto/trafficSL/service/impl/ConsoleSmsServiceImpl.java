package io.galacto.trafficSL.service.impl;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import io.galacto.trafficSL.service.SmsNotificationService;

@Service
public class ConsoleSmsServiceImpl implements SmsNotificationService {

    private static final Logger log = LoggerFactory.getLogger(ConsoleSmsServiceImpl.class);

    @Override
    public void sendSms(String phoneNumber, String message) {
        log.info("══════════════════════════════════════");
        log.info("SMS TO: {} | MSG: {}", phoneNumber, message);
        log.info("══════════════════════════════════════");
    }
}
