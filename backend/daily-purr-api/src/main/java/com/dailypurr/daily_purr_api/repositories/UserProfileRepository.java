package com.dailypurr.daily_purr_api.repositories;

import com.dailypurr.daily_purr_api.models.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserProfileRepository extends JpaRepository<UserProfile, Integer> {
    Optional<UserProfile> findByEmail(String email);

    Boolean existsByEmail(String email);
}
