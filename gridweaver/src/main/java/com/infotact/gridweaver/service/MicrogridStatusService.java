package com.infotact.gridweaver.service;

import com.infotact.gridweaver.model.MicrogridStatus;
import org.springframework.stereotype.Service;

@Service
public class MicrogridStatusService {

    private final DeviceService deviceService;
    private final EnergyReadingService energyReadingService;

    public MicrogridStatusService(DeviceService deviceService,
            EnergyReadingService energyReadingService) {
        this.deviceService = deviceService;
        this.energyReadingService = energyReadingService;
    }

    public MicrogridStatus getMicrogridStatus() {

        int onlineDevices = 0;
        int offlineDevices = 0;

        for (var device : deviceService.getAllDevices()) {
            if ("ONLINE".equalsIgnoreCase(device.getStatus())) {
                onlineDevices++;
            } else {
                offlineDevices++;
            }
        }

        double totalGeneration = energyReadingService.getTotalGeneration();
        double totalConsumption = energyReadingService.getTotalConsumption();

      String systemStatus;

if (onlineDevices == 0 && offlineDevices > 0) {
    systemStatus = "CRITICAL";
} else if (offlineDevices > 0) {
    systemStatus = "WARNING";
} else {
    systemStatus = "NORMAL";
}

        return new MicrogridStatus(
                systemStatus,
                totalGeneration,
                totalConsumption,
                onlineDevices,
                offlineDevices
        );
    }
}