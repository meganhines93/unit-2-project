package com.dailypurr.daily_purr_api.repositories;

import com.dailypurr.daily_purr_api.models.Cat;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CatRepository extends JpaRepository<Cat, Integer> {
}
