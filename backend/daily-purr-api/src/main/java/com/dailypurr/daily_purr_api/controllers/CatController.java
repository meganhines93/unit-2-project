package com.dailypurr.daily_purr_api.controllers;

import com.dailypurr.daily_purr_api.models.Cat;
import com.dailypurr.daily_purr_api.repositories.CatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Collection;
import java.util.List;

@RestController
@RequestMapping("/api/cats")
public class CatController {

    @Autowired
    CatRepository catRepository;

    @GetMapping("")
    public List<?> getAllCats() {
        return catRepository.findAll();
    }

    @GetMapping("/details/{catId}")
    public Cat getCatById(@PathVariable int catId) {
        return catRepository.findById(catId).orElse(null);
    }

    @PostMapping("/add")
    public String addNewCat(@RequestParam String name, int age, String color, String breed, @RequestParam("personality") List<String> personality, @RequestParam("good_with") List<String> good_with, String description, String imageURL, boolean available, String gender, BigDecimal adoption_fee, String adoption_info) {
        Cat newCat = new Cat(name, age, color, breed, personality, good_with, description, imageURL, available, gender, adoption_fee, adoption_info);
        catRepository.save(newCat);
        return "New Cat has been added " + newCat;
    }
}
