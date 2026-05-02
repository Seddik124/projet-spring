package com.votreecole.projet_spring.repository;

import com.votreecole.projet_spring.model.Cours;
import com.votreecole.projet_spring.model.Support;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface SupportRepository extends JpaRepository<Support, UUID> {
    List<Support> findByCours(Cours cours);
    List<Support> findByCoursOrderByUploadeLe(Cours cours);
}