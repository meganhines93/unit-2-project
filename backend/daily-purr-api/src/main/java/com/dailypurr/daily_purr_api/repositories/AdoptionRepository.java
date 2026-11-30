package com.dailypurr.daily_purr_api.repositories;

import com.dailypurr.daily_purr_api.models.Adoption;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdoptionRepository extends JpaRepository<Adoption, Integer>{
}
