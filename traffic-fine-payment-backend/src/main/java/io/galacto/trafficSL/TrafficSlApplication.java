package io.galacto.trafficSL;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class TrafficSlApplication {

	public static void main(String[] args) {
		SpringApplication.run(TrafficSlApplication.class, args);
	}

}
