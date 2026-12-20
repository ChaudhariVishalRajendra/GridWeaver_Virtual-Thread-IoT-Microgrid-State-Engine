
package com.infotact.gridweaver.controller;

import com.infotact.gridweaver.model.EnergyReading;
import com.infotact.gridweaver.service.EnergyReadingService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/v1/readings")
public class EnergyReadingController {

    private final EnergyReadingService energyReadingService;

    public EnergyReadingController(EnergyReadingService energyReadingService) {
        this.energyReadingService = energyReadingService;
    }

    @GetMapping
    public List<EnergyReading> getAllReadings() {
        return energyReadingService.getAllReadings();
    }
}
