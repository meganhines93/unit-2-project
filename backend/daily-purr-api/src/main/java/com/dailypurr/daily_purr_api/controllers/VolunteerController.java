package com.dailypurr.daily_purr_api.controllers;

import com.dailypurr.daily_purr_api.dto.VolunteerDTO;
import com.dailypurr.daily_purr_api.models.Volunteer;
import com.dailypurr.daily_purr_api.repositories.VolunteerRepository;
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
@RequestMapping("/api/volunteers")
public class VolunteerController {

    @Autowired
    VolunteerRepository volunteerRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllVolunteers() {
        List<Volunteer> allVolunteers = volunteerRepository.findAll();
        return new ResponseEntity<>(allVolunteers, HttpStatus.OK);
    }

    @GetMapping(value="/details/{volunteerId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getVolunteerById(@PathVariable int volunteerId) throws NoResourceFoundException {
        Volunteer volunteer = volunteerRepository.findById(volunteerId).orElse(null);
        if (volunteer == null) {
            String path = "/api/volunteer/details" + volunteerId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path);
        } else {
            volunteerRepository.deleteById(volunteerId);
            return new ResponseEntity<>(volunteer, HttpStatus.OK);
        }
    }

    @PostMapping(value="/add", consumes= MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewVolunteer(@Valid @RequestBody VolunteerDTO volunteerData){
        Volunteer volunteer = new Volunteer(
                volunteerData.getFirst_name(),
                volunteerData.getLast_name(),
                volunteerData.getEmail(),
                volunteerData.getPhone_number(),
                volunteerData.getStreet_address(),
                volunteerData.getCity(),
                volunteerData.getState(),
                volunteerData.getZip_code(),
                volunteerData.getDays_available(),
                volunteerData.getTime_available(),
                volunteerData.getExperience(),
                volunteerData.getAdditional_Information());
        volunteerRepository.save(volunteer);
        return new ResponseEntity<>(volunteer, HttpStatus.CREATED);
    }

    @DeleteMapping(value="/delete/{volunteerId}")
    public ResponseEntity<?> deleteVolunteer(@PathVariable int volunteerId) throws NoResourceFoundException {
        Volunteer volunteer = volunteerRepository.findById(volunteerId).orElse(null);
        if (volunteer == null) {
            String path = "/api/volunteer/delete" + volunteerId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path);
        } else {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }
}
