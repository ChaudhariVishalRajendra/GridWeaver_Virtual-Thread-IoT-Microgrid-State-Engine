package com.infotact.gridweaver.controller;

import com.infotact.gridweaver.model.DashboardSummary;
import com.infotact.gridweaver.service.EnergyReadingService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    private final EnergyReadingService energyReadingService;

    public DashboardController(EnergyReadingService energyReadingService) {
        this.energyReadingService = energyReadingService;
    }

    @GetMapping("/summary")
    public DashboardSummary getDashboardSummary() {

        double generation = energyReadingService.getTotalGeneration();
        double consumption = energyReadingService.getTotalConsumption();

        return new DashboardSummary(generation, consumption);
    }
}