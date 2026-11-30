package com.dailypurr.daily_purr_api.repositories;

import com.dailypurr.daily_purr_api.models.Event;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EventRepository extends JpaRepository<Event, Integer> {
}
