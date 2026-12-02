package com.dailypurr.daily_purr_api.controllers;

import com.dailypurr.daily_purr_api.models.MenuItems;
import com.dailypurr.daily_purr_api.repositories.MenuItemsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.awt.*;
import java.math.BigDecimal;
import java.util.Collection;
import java.util.List;

@RestController
@RequestMapping("/api/menuitems")
public class MenuItemController {

    @Autowired
    MenuItemsRepository menuItemsRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllMenuItems() {
        List<MenuItems> allMenuItems = menuItemsRepository.findAll();
        return new ResponseEntity<>(allMenuItems, HttpStatus.OK);
    }

    @GetMapping(value="/details/{menuitemId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getMenuitemById(@PathVariable int menuitemId) throws NoResourceFoundException {
        MenuItems menuitem = menuItemsRepository.findById(menuitemId).orElse(null);
        if (menuitem == null) {
            String path = "/api/menuitem/details/" + menuitemId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path);
        } else {
            return new ResponseEntity<>(menuitem, HttpStatus.OK);
        }
    }

    @PostMapping(value = "/add", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewMenuItem(@RequestBody MenuItems menuItem) {
        menuItemsRepository.save(menuItem);
        return new ResponseEntity<>(menuItem, HttpStatus.CREATED);
    }

}
