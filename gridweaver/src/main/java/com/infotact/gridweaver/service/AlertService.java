
package com.infotact.gridweaver.service;

import com.infotact.gridweaver.model.Alert;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AlertService {

    private final List<Alert> alerts = new ArrayList<>();

    public AlertService() {

        alerts.add(new Alert(
                1L,
                "Low Battery Level",
                "Battery level is below the recommended limit.",
                "WARNING",
                "ACTIVE"
        ));

        alerts.add(new Alert(
                2L,
                "Solar Generation Low",
                "Solar panel generation is currently low.",
                "INFO",
                "ACTIVE"
        ));

        alerts.add(new Alert(
                3L,
                "Device Offline",
                "Smart Meter 1 is currently offline.",
                "CRITICAL",
                "ACTIVE"
        ));
    }

    public List<Alert> getAllAlerts() {
        return alerts;
    }

    public Alert resolveAlert(Long id) {

        for (Alert alert : alerts) {

            if (alert.getId().equals(id)) {
                alert.setStatus("RESOLVED");
                return alert;
            }
        }

        return null;
    }
}
