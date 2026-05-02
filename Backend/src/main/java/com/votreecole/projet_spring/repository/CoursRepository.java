package com.votreecole.projet_spring.repository;

import com.votreecole.projet_spring.model.Cours;
import com.votreecole.projet_spring.model.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CoursRepository extends JpaRepository<Cours, UUID> {
    List<Cours> findByProfesseur(Utilisateur professeur);
    Optional<Cours> findByCodeAcces(String codeAcces);
    List<Cours> findByEstActifTrue();
}
