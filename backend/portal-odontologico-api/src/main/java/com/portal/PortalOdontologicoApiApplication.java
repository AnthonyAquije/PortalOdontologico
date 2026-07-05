package com.portal;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.boot.autoconfigure.domain.EntityScan;

@SpringBootApplication(scanBasePackages = "com.portalodontologico")
@EnableJpaRepositories(basePackages = "com.portalodontologico.repository")
@EntityScan(basePackages = "com.portalodontologico.model")
public class PortalOdontologicoApiApplication {
    public static void main(String[] args) {
        SpringApplication.run(PortalOdontologicoApiApplication.class, args);
    }
}
