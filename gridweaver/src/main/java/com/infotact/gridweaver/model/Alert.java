package com.infotact.gridweaver.model;

public class Alert {

    private Long id;
    private String title;
    private String message;
    private String severity;
    private String status;

    public Alert() {
    }

    public Alert(Long id, String title, String message, String severity, String status) {
        this.id = id;
        this.title = title;
        this.message = message;
        this.severity = severity;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}