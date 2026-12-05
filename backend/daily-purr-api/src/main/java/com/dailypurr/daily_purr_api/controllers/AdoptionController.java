package com.dailypurr.daily_purr_api.controllers;


import com.dailypurr.daily_purr_api.dto.AdoptionDTO;
import com.dailypurr.daily_purr_api.dto.AdoptionStatusDTO;
import com.dailypurr.daily_purr_api.dto.EventDTO;
import com.dailypurr.daily_purr_api.models.Adoption;
import com.dailypurr.daily_purr_api.models.Cat;
import com.dailypurr.daily_purr_api.models.Event;
import com.dailypurr.daily_purr_api.repositories.AdoptionRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.resource.NoResourceFoundException;
import com.dailypurr.daily_purr_api.repositories.CatRepository;

import java.util.List;


@RestController
@RequestMapping("/api/adoptions")
public class AdoptionController {

    @Autowired
    AdoptionRepository adoptionRepository;

    @Autowired
    CatRepository catRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllAdoptions() {
        List<Adoption> allAdoptions = adoptionRepository.findAll();
        return new ResponseEntity<>(allAdoptions, HttpStatus.OK);
    }

    @GetMapping(value="/details/{adoptionId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getAdoptionById(@PathVariable int adoptionId) throws NoResourceFoundException {
        Adoption adoption = adoptionRepository.findById(adoptionId).orElse(null);
        if (adoption == null) {
            String path = "/api/adoption/details/" + adoptionId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path);
        } else {
            return new ResponseEntity<>(adoption, HttpStatus.OK);
        }
    }

    @PostMapping(value="/add", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewAdoption(@Valid @RequestBody AdoptionDTO adoptionData) {
        Cat cat = catRepository.findById(adoptionData.getCatId()).orElse(null);
                Adoption adoption = new Adoption(
                adoptionData.getFirst_name(),
                adoptionData.getLast_name(),
                adoptionData.getEmail(),
                adoptionData.getPhone_number(),
                adoptionData.getStreet_address(),
                adoptionData.getCity(),
                adoptionData.getState(),
                adoptionData.getZip_code(),
                adoptionData.getAbout_your_home(),
                adoptionData.getType_of_home(),
                cat,
                adoptionData.getWhy_adopt(),
                adoptionData.getDescribe_your_lifestyle(),
                adoptionData.getNew_cat_life(),
                adoptionData.isCommitment_entire_life(),
                adoptionData.isKeep_indoors(),
                adoptionData.getAdditional_comments()
        );
        adoptionRepository.save(adoption);
        return new ResponseEntity<>(adoption,HttpStatus.CREATED);
    }

    @PutMapping("/update/{adoptionId}/status")
    public ResponseEntity<?> updateAdoptionStatus(@PathVariable int adoptionId, @Valid @RequestBody AdoptionStatusDTO statusData){
        Adoption adoption = adoptionRepository.findById(adoptionId).orElse(null);
        if (adoption == null){
            return new ResponseEntity<>("Adoption not found", HttpStatus.NOT_FOUND);
        }
        String status = statusData.getStatus();
        if (!"PENDING".equals(status) && !"Approved".equals(status)&& !"DENIED".equals(status)){
            return new ResponseEntity<>(
                    "Status must be PENDING, APPROVED, or DENIED", HttpStatus.BAD_REQUEST
            );
        }
        adoption.setStatus(status);
        adoptionRepository.save(adoption);
        return new ResponseEntity<>(adoption, HttpStatus.OK);
    }


    @DeleteMapping(value="/delete/{adoptionId}")
    public ResponseEntity<?> deleteAdoption(@PathVariable int adoptionId) throws NoResourceFoundException {
        Adoption adoption = adoptionRepository.findById(adoptionId).orElse(null);
        if (adoption == null) {
            String path = "/api/adoption/delete/" + adoptionId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path);
        } else {
            adoptionRepository.deleteById(adoptionId);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }
}
