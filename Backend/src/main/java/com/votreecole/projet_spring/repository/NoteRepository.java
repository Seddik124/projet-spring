package com.votreecole.projet_spring.repository;

import com.votreecole.projet_spring.model.Rendu;
import com.votreecole.projet_spring.model.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface NoteRepository extends JpaRepository<Rendu, UUID> {
    List<Rendu> findByEtudiant(Utilisateur etudiant);

    List<Rendu> findByDevoirId(UUID devoirId);

    boolean existsByDevoirIdAndEtudiantId(UUID devoirId, UUID etudiantId);
}