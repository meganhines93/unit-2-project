package com.dailypurr.daily_purr_api.controllers;

import com.dailypurr.daily_purr_api.models.Volunteer;
import com.dailypurr.daily_purr_api.repositories.VolunteerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;

@RestController
@RequestMapping("/api/volunteers")
public class VolunteerController {

    @Autowired
    VolunteerRepository volunteerRepository;

    @GetMapping("")
    public Collection<Volunteer> getAllVolunteers() {
        return volunteerRepository.findAll();
    }

    @GetMapping("/details/{volunteerId}")
    public Volunteer getVolunteerById(@PathVariable int volunteerId) {
        return volunteerRepository.findById(volunteerId).orElse(null);
    }

    @PostMapping("/add")
    public String addNewVolunteer(@RequestParam String first_name, String last_name, String email, String phone_number, String street_address, String city, String state, String zip_code, String days_available, String time_available, String experience, String additional_Information) {
        Volunteer newVolunteer = new Volunteer(first_name, last_name, email, phone_number, street_address, city, state, zip_code, days_available, time_available, experience,additional_Information);
        volunteerRepository.save(newVolunteer);
        return "Volunteer Form has been submitted: " + newVolunteer;
    }
}
