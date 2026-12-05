package com.dailypurr.daily_purr_api.controllers;

import com.dailypurr.daily_purr_api.dto.MenuItemDTO;
import com.dailypurr.daily_purr_api.models.Cat;
import com.dailypurr.daily_purr_api.models.MenuItems;
import com.dailypurr.daily_purr_api.repositories.MenuItemsRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.awt.*;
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

    @GetMapping(value="/delete/{menuitemId}")
    public ResponseEntity<?> deleteMenuItems(@PathVariable int menuitemId) throws NoResourceFoundException {
        MenuItems menuitem = menuItemsRepository.findById(menuitemId).orElse(null);
        if (menuitem == null) {
            String path = "/api/menuitem/delete/" + menuitemId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path);
        } else {
            menuItemsRepository.deleteById(menuitemId);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }

    @PostMapping(value = "/add", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewMenuItem(@Valid @RequestBody MenuItemDTO menuItemData) {
        MenuItems menuItems = new MenuItems(
                menuItemData.getName(),
                menuItemData.getCategory(),
                menuItemData.getDescription(),
                menuItemData.getPrice(),
                menuItemData.getImageURL(),
                menuItemData.getAvailable());
        menuItemsRepository.save(menuItems);
        return new ResponseEntity<>(menuItems, HttpStatus.CREATED);
    }

    @PutMapping("/update/{menuItemId}")
    public ResponseEntity<?> updateMenuItem(@PathVariable int menuItemId, @Valid @RequestBody MenuItemDTO menuItemData) {
        MenuItems menuItem = menuItemsRepository.findById(menuItemId).orElse(null);
        if (menuItem == null) {
            return new ResponseEntity<>("Menu item not found", HttpStatus.NOT_FOUND);
        }
        menuItem.setName(menuItemData.getName());
        menuItem.setDescription(menuItemData.getDescription());
        menuItem.setPrice(menuItemData.getPrice());
        menuItemsRepository.save(menuItem);
        return new ResponseEntity<>(menuItem, HttpStatus.OK);
    }

    @DeleteMapping(value = "/delete/{menuItemId}")
    public ResponseEntity<?> deleteMenuItem(@PathVariable int menuItemId) throws NoResourceFoundException {
        MenuItems menuItems = menuItemsRepository.findById(menuItemId).orElse(null);
        if (menuItems == null) {
            String path = "/api/menuItem/delete/" + menuItemId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path);
        } else {
            menuItemsRepository.deleteById(menuItemId);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }

    }


}
