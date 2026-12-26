package com.infotact.gridweaver.model;

public class MicrogridStatus {

    private String systemStatus;
    private double totalGeneration;
    private double totalConsumption;
    private int onlineDevices;
    private int offlineDevices;

    public MicrogridStatus() {
    }

    public MicrogridStatus(String systemStatus, double totalGeneration,
            double totalConsumption, int onlineDevices, int offlineDevices) {
        this.systemStatus = systemStatus;
        this.totalGeneration = totalGeneration;
        this.totalConsumption = totalConsumption;
        this.onlineDevices = onlineDevices;
        this.offlineDevices = offlineDevices;
    }

    public String getSystemStatus() {
        return systemStatus;
    }

    public double getTotalGeneration() {
        return totalGeneration;
    }

    public double getTotalConsumption() {
        return totalConsumption;
    }

    public int getOnlineDevices() {
        return onlineDevices;
    }

    public int getOfflineDevices() {
        return offlineDevices;
    }
}
