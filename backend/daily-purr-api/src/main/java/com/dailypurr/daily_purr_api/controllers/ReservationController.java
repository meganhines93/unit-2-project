package com.dailypurr.daily_purr_api.controllers;

import com.dailypurr.daily_purr_api.dto.ReservationDTO;
import com.dailypurr.daily_purr_api.models.Reservations;
import com.dailypurr.daily_purr_api.repositories.ReservationsRepository;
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
@RequestMapping("/api/reservations")
public class ReservationController {

    @Autowired
    ReservationsRepository reservationsRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllReservations() {
        List<Reservations> allReservations = reservationsRepository.findAll();
        return new ResponseEntity<>(allReservations, HttpStatus.OK);
    }

    @GetMapping(value="/details/{reservationId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getReservationById(@PathVariable int reservationId) throws NoResourceFoundException {
        Reservations reservations = reservationsRepository.findById(reservationId).orElse(null);
        if (reservations == null) {
            String path = "/api/reservations/details/" + reservationId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path);
        } else {
            reservationsRepository.deleteById(reservationId);
            return new ResponseEntity<>(reservations, HttpStatus.OK);
        }
    }

    @PostMapping(value = "/add", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewReservation(@Valid @RequestBody ReservationDTO reservationData){
        Reservations reservations = new Reservations(
                reservationData.getFirst_name(),
                reservationData.getLast_name(),
                reservationData.getEmail(),
                reservationData.getPhone_number(),
                reservationData.getNumber_of_guests(),
                reservationData.getEvent_id());
        reservationsRepository.save(reservations);
        return new ResponseEntity<>(reservations, HttpStatus.CREATED);
    }

    @DeleteMapping(value="/delete/{reservationId}")
    public ResponseEntity<?> deleteReservation(@PathVariable int reservationId) throws NoResourceFoundException {
        Reservations reservations = reservationsRepository.findById(reservationId).orElse(null);
        if (reservations == null) {
            String path = "/api/reservations/delete/" + reservationId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path);
        } else {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }
}
