package com.votreecole.projet_spring.repository;

import com.votreecole.projet_spring.model.Cours;
import com.votreecole.projet_spring.model.CoursEtudiant;
import com.votreecole.projet_spring.model.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CoursEtudiantRepository extends JpaRepository<CoursEtudiant, UUID> {
    List<CoursEtudiant> findByEtudiant(Utilisateur etudiant);
    List<CoursEtudiant> findByCours(Cours cours);
    Optional<CoursEtudiant> findByCoursAndEtudiant(Cours cours, Utilisateur etudiant);
    boolean existsByCoursAndEtudiant(Cours cours, Utilisateur etudiant);
}