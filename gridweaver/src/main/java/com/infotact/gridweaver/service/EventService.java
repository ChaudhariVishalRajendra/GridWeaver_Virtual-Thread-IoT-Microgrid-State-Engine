package com.infotact.gridweaver.service;

import com.infotact.gridweaver.model.Event;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class EventService {

    private final List<Event> events = new ArrayList<>();

    public EventService() {

        events.add(new Event(
                1L,
                "DEVICE_ONLINE",
                "Solar Panel 1 came online.",
                "Solar Panel 1",
                "2026-12-23 09:00:00"
        ));

        events.add(new Event(
                2L,
                "DEVICE_OFFLINE",
                "Smart Meter 1 went offline.",
                "Smart Meter 1",
                "2026-12-23 10:30:00"
        ));

        events.add(new Event(
                3L,
                "ENERGY_UPDATE",
                "Battery energy reading was updated.",
                "Battery 1",
                "2026-12-23 11:15:00"
        ));
    }

    public List<Event> getAllEvents() {
        return events;
    }
}
