package com.infotact.gridweaver.model;

public class DashboardSummary {

    private double totalGeneration;
    private double totalConsumption;

    public DashboardSummary() {
    }

    public DashboardSummary(double totalGeneration, double totalConsumption) {
        this.totalGeneration = totalGeneration;
        this.totalConsumption = totalConsumption;
    }

    public double getTotalGeneration() {
        return totalGeneration;
    }

    public void setTotalGeneration(double totalGeneration) {
        this.totalGeneration = totalGeneration;
    }

    public double getTotalConsumption() {
        return totalConsumption;
    }

    public void setTotalConsumption(double totalConsumption) {
        this.totalConsumption = totalConsumption;
    }
}