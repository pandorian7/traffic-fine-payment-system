package io.galacto.trafficSL.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app")
public record AppProperties(
    String jwtSecret,
    long jwtExpiration,
    String twilioSid,
    String twilioAuthToken,
    String twilioNumberFrom
) {}
