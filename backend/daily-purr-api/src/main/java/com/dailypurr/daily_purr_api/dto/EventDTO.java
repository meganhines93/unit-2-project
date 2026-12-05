package com.dailypurr.daily_purr_api.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public class EventDTO {

    String title;
    LocalDate date;
    LocalTime time;
    String description;
    String price;
    int capacity;
    String category;
    String imageURL;

    public EventDTO(String title, LocalDate date, LocalTime time, String description, String price, int capacity, String category, String imageURL) {
        this.title = title;
        this.date = date;
        this.time = time;
        this.description = description;
        this.price = price;
        this.capacity = capacity;
        this.category = category;
        this.imageURL = imageURL;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public LocalTime getTime() {
        return time;
    }

    public void setTime(LocalTime time) {
        this.time = time;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getPrice() {
        return price;
    }

    public void setPrice(String price) {
        this.price = price;
    }

    public int getCapacity() {
        return capacity;
    }

    public void setCapacity(int capacity) {
        this.capacity = capacity;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getImageURL() {
        return imageURL;
    }

    public void setImageURL(String imageURL) {
        this.imageURL = imageURL;
    }
}
