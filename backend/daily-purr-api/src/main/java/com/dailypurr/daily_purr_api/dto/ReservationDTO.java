package com.dailypurr.daily_purr_api.dto;

import com.dailypurr.daily_purr_api.models.Event;
import jakarta.validation.constraints.NotNull;

public class ReservationDTO {

    String first_name;
    String last_name;
    String email;
    String phone_number;
    int number_of_guests;

    @NotNull(message="Event id is required.")
    private int event_id;

    public ReservationDTO(String first_name, String last_name, String email, String phone_number, int number_of_guests, Event event_id) {
        this.first_name = first_name;
        this.last_name = last_name;
        this.email = email;
        this.phone_number = phone_number;
        this.number_of_guests = number_of_guests;
        int eventId;
    }

    public String getFirst_name() {
        return first_name;
    }

    public void setFirst_name(String first_name) {
        this.first_name = first_name;
    }

    public String getLast_name() {
        return last_name;
    }

    public void setLast_name(String last_name) {
        this.last_name = last_name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone_number() {
        return phone_number;
    }

    public void setPhone_number(String phone_number) {
        this.phone_number = phone_number;
    }

    public int getNumber_of_guests() {
        return number_of_guests;
    }

    public void setNumber_of_guests(int number_of_guests) {
        this.number_of_guests = number_of_guests;
    }

    private int eventId;

    public int getEventId() {
        return eventId;
    }

    public void setEventId(int eventId) {
        this.eventId = eventId;
    }
}
