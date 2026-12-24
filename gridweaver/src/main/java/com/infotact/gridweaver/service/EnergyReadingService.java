package com.infotact.gridweaver.service;

import com.infotact.gridweaver.model.EnergyReading;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class EnergyReadingService {

    private final List<EnergyReading> readings = new ArrayList<>();

    public EnergyReadingService() {

        readings.add(new EnergyReading(
                1L, 1L, "Solar Panel 1",
                "GENERATION", 5.0, 12.5));

        readings.add(new EnergyReading(
                2L, 2L, "Battery 1",
                "GENERATION", 3.0, 8.0));

        readings.add(new EnergyReading(
                3L, 3L, "Smart Meter 1",
                "CONSUMPTION", 0.0, 6.5));
    }

    public List<EnergyReading> getAllReadings() {
        return readings;
    }  

    public double getTotalGeneration() {
        return readings.stream()
                .filter(reading -> reading.getReadingType().equals("GENERATION"))
                .mapToDouble(EnergyReading::getPower)
                .sum();
    }

    public double getTotalConsumption() {
        return readings.stream()
                .filter(reading -> reading.getReadingType().equals("CONSUMPTION"))
                .mapToDouble(EnergyReading::getPower)
                .sum();
    }
}