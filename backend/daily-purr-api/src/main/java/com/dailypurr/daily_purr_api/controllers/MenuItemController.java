package com.dailypurr.daily_purr_api.controllers;

import com.dailypurr.daily_purr_api.models.MenuItems;
import com.dailypurr.daily_purr_api.repositories.MenuItemsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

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
    public List<?> getAllMenuItems(){
        return menuItemsRepository.findAll();
    }

    @GetMapping("/details/{menuitemId}")
    public MenuItems getMenuitemById(@PathVariable int menuitemId) {
        return menuItemsRepository.findById(menuitemId).orElse(null);
    }

    @PostMapping("/add")
    public String addNewMenuItem(@RequestParam String name, String category, String description, BigDecimal price, String imageURL, String available){
        MenuItems newMenuItem = new MenuItems(name, category, description, price, imageURL, available);
        menuItemsRepository.save(newMenuItem);
        return "Menu item has been added: " + newMenuItem;
    }
}
