
package com.infotact.gridweaver.service;

import com.infotact.gridweaver.model.Device;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class DeviceService {

    private final List<Device> devices = new ArrayList<>();

    public DeviceService() {
        devices.add(new Device(1L, "Solar Panel 1", "SOLAR", 5.0, "ONLINE"));
        devices.add(new Device(2L, "Battery 1", "BATTERY", 3.0, "ONLINE"));
        devices.add(new Device(3L, "Smart Meter 1", "METER", 0.0, "OFFLINE"));
    }

    public List<Device> getAllDevices() {
        return devices;
    }

    public Device getDeviceById(Long id) {
        for (Device device : devices) {
            if (device.getId().equals(id)) {
                return device;
            }
        }
        return null;
    }
}

