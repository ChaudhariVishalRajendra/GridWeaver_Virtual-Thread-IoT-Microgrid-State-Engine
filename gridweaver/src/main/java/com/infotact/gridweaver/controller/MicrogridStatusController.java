package com.infotact.gridweaver.controller;

import com.infotact.gridweaver.model.MicrogridStatus;
import com.infotact.gridweaver.service.MicrogridStatusService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/microgrid")
@CrossOrigin(origins = "http://localhost:5173")
public class MicrogridStatusController {

    private final MicrogridStatusService microgridStatusService;

    public MicrogridStatusController(MicrogridStatusService microgridStatusService) {
        this.microgridStatusService = microgridStatusService;
    }

    @GetMapping("/status")
    public MicrogridStatus getMicrogridStatus() {
        return microgridStatusService.getMicrogridStatus();
    }
}