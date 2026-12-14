package com.dailypurr.daily_purr_api.controllers;


import com.dailypurr.daily_purr_api.dto.AdoptionDTO;
import com.dailypurr.daily_purr_api.models.Adoption;
import com.dailypurr.daily_purr_api.models.Cat;
import com.dailypurr.daily_purr_api.repositories.AdoptionRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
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

    @PostMapping(value="/add", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewAdoption(@Valid @RequestBody AdoptionDTO adoptionData) {
        // Find the cat selected on the adoption application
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
}
