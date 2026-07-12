package io.galacto.trafficSL.service;

import org.springframework.stereotype.Service;

import com.twilio.Twilio;
import com.twilio.type.PhoneNumber;
import com.twilio.rest.api.v2010.account.Message;

import io.galacto.trafficSL.config.AppProperties;

@Service
public class SmsNotificationService {

    private final String numberFrom;

    public SmsNotificationService(AppProperties properties) {
        Twilio.init(properties.twilioSid(), properties.twilioAuthToken());
        this.numberFrom = properties.twilioNumberFrom();
    }


    public void sendSms(String toPhoneNumber, String message) {
        var to = new PhoneNumber(String.format("whatsapp:%s", toPhoneNumber));
        var from = new PhoneNumber(String.format("whatsapp:%s", this.numberFrom));
        var response = Message.creator(to, from, message).create();
        System.out.println(response.getBody());
    }
}
