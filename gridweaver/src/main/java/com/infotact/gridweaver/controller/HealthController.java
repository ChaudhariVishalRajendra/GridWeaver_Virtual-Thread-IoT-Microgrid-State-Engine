
package com.infotact.gridweaver.controller;

import com.infotact.gridweaver.dto.response.HealthResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;

@RestController
@RequestMapping("/api/v1")
public class HealthController {

    private final String applicationName;
    private final boolean virtualThreadsEnabled;

    public HealthController(
            @Value("${spring.application.name:gridweaver}") String applicationName,
            @Value("${spring.threads.virtual.enabled:false}") boolean virtualThreadsEnabled
    ) {
        this.applicationName = applicationName;
        this.virtualThreadsEnabled = virtualThreadsEnabled;
    }

    @GetMapping("/health")
    public HealthResponse health() {
        Thread currentThread = Thread.currentThread();

        return new HealthResponse(
                "UP",
                applicationName,
                System.getProperty("java.version"),
                virtualThreadsEnabled && currentThread.isVirtual(),
                currentThread.toString(),
                Instant.now()
        );
    }
}
