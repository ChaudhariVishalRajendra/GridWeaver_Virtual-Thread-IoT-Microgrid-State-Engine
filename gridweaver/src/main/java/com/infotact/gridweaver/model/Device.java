
package com.infotact.gridweaver.model;

public class Device {

    private Long id;
    private String name;
    private String type;
    private double powerOutput;
    private String status;

    public Device() {
    }

    public Device(Long id, String name, String type, double powerOutput, String status) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.powerOutput = powerOutput;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public double getPowerOutput() {
        return powerOutput;
    }

    public void setPowerOutput(double powerOutput) {
        this.powerOutput = powerOutput;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}

