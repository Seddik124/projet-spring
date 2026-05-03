package com.votreecole.projet_spring.repository;

import com.votreecole.projet_spring.model.Commentaire;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface CommentaireRepository extends JpaRepository<Commentaire, UUID> {
    List<Commentaire> findByPublicationId(UUID publicationId);

    List<Commentaire> findByAuteurId(UUID auteurId);

    List<Commentaire> findAllByOrderByEcritLeDesc();
}