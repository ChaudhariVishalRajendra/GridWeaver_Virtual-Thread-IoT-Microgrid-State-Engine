package com.infotact.gridweaver.model;

public class EnergyReading {

    private Long id;
    private Long deviceId;
    private String deviceName;
    private String readingType;
    private double power;
    private double energy;

    public EnergyReading() {
    }

    public EnergyReading(Long id, Long deviceId, String deviceName,
                         String readingType, double power, double energy) {
        this.id = id;
        this.deviceId = deviceId;
        this.deviceName = deviceName;
        this.readingType = readingType;
        this.power = power;
        this.energy = energy;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getDeviceId() {
        return deviceId;
    }

    public void setDeviceId(Long deviceId) {
        this.deviceId = deviceId;
    }

    public String getDeviceName() {
        return deviceName;
    }

    public void setDeviceName(String deviceName) {
        this.deviceName = deviceName;
    }

    public String getReadingType() {
        return readingType;
    }

    public void setReadingType(String readingType) {
        this.readingType = readingType;
    }

    public double getPower() {
        return power;
    }

    public void setPower(double power) {
        this.power = power;
    }

    public double getEnergy() {
        return energy;
    }

    public void setEnergy(double energy) {
        this.energy = energy;
    }
}