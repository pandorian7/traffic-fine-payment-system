package io.galacto.trafficSL.service;

public interface SmsNotificationService {
    void sendSms(String phoneNumber, String message);
}
