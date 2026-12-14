package com.dailypurr.daily_purr_api.controllers;

import com.dailypurr.daily_purr_api.dto.ReservationDTO;
import com.dailypurr.daily_purr_api.models.Event;
import com.dailypurr.daily_purr_api.models.Reservations;
import com.dailypurr.daily_purr_api.repositories.ReservationsRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.dailypurr.daily_purr_api.repositories.EventRepository;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {

    @Autowired
    ReservationsRepository reservationsRepository;

    @Autowired
    EventRepository eventRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllReservations() {
        List<Reservations> allReservations = reservationsRepository.findAll();
        return new ResponseEntity<>(allReservations, HttpStatus.OK);
    }

    @PostMapping(value = "/add", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewReservation(@Valid @RequestBody ReservationDTO reservationData){
        Event event = eventRepository.findById(reservationData.getEventId()).orElse(null);
        if (event == null){
            return new ResponseEntity<>("Event not found", HttpStatus.NOT_FOUND);
        }
        Reservations reservations = new Reservations(
                reservationData.getFirst_name(),
                reservationData.getLast_name(),
                reservationData.getEmail(),
                reservationData.getPhone_number(),
                reservationData.getNumber_of_guests(),
                event.getId());
        reservationsRepository.save(reservations);
        return new ResponseEntity<>(reservations, HttpStatus.CREATED);
    }
}
