package com.dailypurr.daily_purr_api.controllers;

import com.dailypurr.daily_purr_api.models.Event;
import com.dailypurr.daily_purr_api.repositories.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Collection;
import java.util.List;

@RestController
@RequestMapping("/api/events")
public class EventController {

    @Autowired
    EventRepository eventRepository;

    @GetMapping("")
    public List<?> getAllEvents() {
        return eventRepository.findAll();
    }

    @GetMapping("/details/{eventId}")
    public Event getEventById(@PathVariable int eventId) {
        return eventRepository.findById(eventId).orElse(null);
    }

    @PostMapping("/add")
    public String addNewEvent(@RequestParam String title, LocalDate date, LocalTime time, String description, String price, int capacity, String category, String imageURL) {
        Event newEvent = new Event(title, date, time, description, price, capacity, category, imageURL);
        eventRepository.save(newEvent);
        return "Event has been added: " + newEvent;
    }
}
