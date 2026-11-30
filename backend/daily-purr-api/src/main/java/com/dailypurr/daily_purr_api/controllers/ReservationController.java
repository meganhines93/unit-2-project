package com.dailypurr.daily_purr_api.controllers;

import com.dailypurr.daily_purr_api.models.Reservations;
import com.dailypurr.daily_purr_api.repositories.ReservationsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {

    @Autowired
    ReservationsRepository reservationsRepository;

    @GetMapping("")
    public Collection<Reservations> getAllReservations() {
        return reservationsRepository.findAll();
    }

    @GetMapping("/details/{reservationId}")
    public Reservations getReservationById(@PathVariable int reservationId) {
        return reservationsRepository.findById(reservationId).orElse(null);
    }

    @PostMapping("/add")
    public String addNewReservation(@RequestParam String first_name, String last_name, String email, String phone_number, int number_of_guests, int event_id) {
        Reservations newReservation = new Reservations(first_name, last_name, email, phone_number, number_of_guests, event_id);
        reservationsRepository.save(newReservation);
        return "Reservation has been submitted: " + newReservation;
    }
}
