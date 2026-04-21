package com.votreecole.projet_spring.repository;


import com.votreecole.projet_spring.model.Devoir;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DevoirRepository extends JpaRepository<Devoir, Long> {
    }

