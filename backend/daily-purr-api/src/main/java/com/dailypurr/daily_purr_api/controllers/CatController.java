package com.dailypurr.daily_purr_api.controllers;

import com.dailypurr.daily_purr_api.dto.CatDTO;
import com.dailypurr.daily_purr_api.dto.EventDTO;
import com.dailypurr.daily_purr_api.models.Cat;
import com.dailypurr.daily_purr_api.models.Event;
import com.dailypurr.daily_purr_api.repositories.CatRepository;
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
@RequestMapping("/api/cats")
public class CatController {

    @Autowired
    CatRepository catRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllCats() {
        List<Cat> allCats = catRepository.findAll();
        return new ResponseEntity<>(allCats, HttpStatus.OK);
    }

    @GetMapping(value = "/details/{catId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getCatById(@PathVariable int catId) throws NoResourceFoundException {
        Cat cat = catRepository.findById(catId).orElse(null);
        if (cat == null) {
            String path = "/api/cat/details/" + catId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path);
        } else {
            return new ResponseEntity<>(cat, HttpStatus.OK);
        }
    }

    @PostMapping(value = "/add", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewCat(@Valid @RequestBody CatDTO catData) {
        Cat cat = new Cat(
                catData.getName(),
                catData.getAge(),
                catData.getColor(),
                catData.getBreed(),
                catData.getPersonality(),
                catData.getGood_with(),
                catData.getDescription(),
                catData.getImageURL(),
                catData.isAvailable(),
                catData.getGender(),
                catData.getAdoption_fee(),
                catData.getAdoption_info());
        catRepository.save(cat);
        return new ResponseEntity<>(cat, HttpStatus.CREATED);
    }

    @PutMapping("/update/{catId}")
    public ResponseEntity<?> updateCat(@PathVariable int catId, @Valid @RequestBody CatDTO catData) {
        Cat cat = catRepository.findById(catId).orElse(null);
        if (cat == null) {
            return new ResponseEntity<>("Cat not found", HttpStatus.NOT_FOUND);
        }
        cat.setName(catData.getName());
        cat.setAge(catData.getAge());
        cat.setColor(catData.getColor());
        cat.setBreed(catData.getBreed());
        cat.setPersonality(catData.getPersonality());
        cat.setGood_with(catData.getGood_with());
        cat.setDescription(catData.getDescription());
        cat.setImageURL(catData.getImageURL());
        cat.setAvailable(catData.isAvailable());
        cat.setGender(catData.getGender());
        cat.setAdoption_fee(catData.getAdoption_fee());
        cat.setAdoption_info(catData.getAdoption_info());
        catRepository.save(cat);
        return new ResponseEntity<>(cat, HttpStatus.OK);
    }

    @DeleteMapping(value = "/delete/{catId}")
    public ResponseEntity<?> deleteCat(@PathVariable int catId) throws NoResourceFoundException {
        Cat cat = catRepository.findById(catId).orElse(null);
        if (cat == null) {
            String path = "/api/cat/delete/" + catId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path);
        } else {
            catRepository.deleteById(catId);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }

    }

}


