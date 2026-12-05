package com.dailypurr.daily_purr_api.repositories;

import com.dailypurr.daily_purr_api.models.Reservations;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReservationsRepository extends JpaRepository<Reservations, Integer> {
}
