package com.votreecole.projet_spring.repository;

import com.votreecole.projet_spring.model.Cours;
import com.votreecole.projet_spring.model.Devoir;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface DevoirRepository extends JpaRepository<Devoir, UUID> {
    List<Devoir> findByCours(Cours cours);
}