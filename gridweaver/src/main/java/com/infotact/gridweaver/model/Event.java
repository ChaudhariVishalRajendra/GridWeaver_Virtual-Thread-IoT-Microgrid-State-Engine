package com.infotact.gridweaver.model;

public class Event {

    private Long id;
    private String eventType;
    private String description;
    private String deviceName;
    private String timestamp;

    public Event() {
    }

    public Event(Long id, String eventType, String description,
                 String deviceName, String timestamp) {
        this.id = id;
        this.eventType = eventType;
        this.description = description;
        this.deviceName = deviceName;
        this.timestamp = timestamp;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getDeviceName() {
        return deviceName;
    }

    public void setDeviceName(String deviceName) {
        this.deviceName = deviceName;
    }

    public String getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(String timestamp) {
        this.timestamp = timestamp;
    }
}