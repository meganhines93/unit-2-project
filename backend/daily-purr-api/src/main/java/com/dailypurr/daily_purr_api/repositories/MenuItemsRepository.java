package com.dailypurr.daily_purr_api.repositories;

import com.dailypurr.daily_purr_api.models.MenuItems;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MenuItemsRepository extends JpaRepository<MenuItems, Integer> {
}
