package com.dailypurr.daily_purr_api.controllers;

import com.dailypurr.daily_purr_api.dto.EventDTO;
import com.dailypurr.daily_purr_api.models.Event;
import com.dailypurr.daily_purr_api.repositories.EventRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.resource.NoResourceFoundException;
import java.util.List;

@RestController
@RequestMapping("/api/events")
public class EventController {

    @Autowired
    EventRepository eventRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllEvents() {
        List<Event> allEvents = eventRepository.findAll();
        return new ResponseEntity<>(allEvents, HttpStatus.OK);
    }

    @GetMapping(value = "/details/{eventId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getEventById(@PathVariable int eventId) throws NoResourceFoundException {
        Event event = eventRepository.findById(eventId).orElse(null);
        if (event == null) {
            String path = "/api/event/details" + eventId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path);
        } else {
            return new ResponseEntity<>(event, HttpStatus.OK);
        }
    }

    @PostMapping(value = "/add", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewEvent(@Valid @RequestBody EventDTO eventData) {
        Event event = new Event(
                eventData.getTitle(),
                eventData.getDate(),
                eventData.getTime(),
                eventData.getDescription(),
                eventData.getPrice(),
                eventData.getCapacity(),
                eventData.getCategory(),
                eventData.getImageURL()
        );
        eventRepository.save(event);
        return new ResponseEntity<>(event, HttpStatus.CREATED);
    }

    @DeleteMapping(value="/delete/{eventId}")
    public ResponseEntity<?> deleteEvent(@PathVariable int eventId) throws NoResourceFoundException {
        Event event = eventRepository.findById(eventId).orElse(null);
        if (event == null) {
            String path = "/api/event/delete" + eventId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path);
        } else {
            eventRepository.deleteById(eventId);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }
}
