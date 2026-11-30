package com.dailypurr.daily_purr_api.repositories;

import com.dailypurr.daily_purr_api.models.Volunteer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VolunteerRepository extends JpaRepository<Volunteer, Integer> {
}
