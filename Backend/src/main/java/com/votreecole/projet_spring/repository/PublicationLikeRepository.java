package com.votreecole.projet_spring.repository;

import com.votreecole.projet_spring.model.Publication;
import com.votreecole.projet_spring.model.PublicationLike;
import com.votreecole.projet_spring.model.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface PublicationLikeRepository extends JpaRepository<PublicationLike, UUID> {
    Optional<PublicationLike> findByPublicationAndUtilisateur(Publication publication, Utilisateur utilisateur);

    long countByPublication(Publication publication);
}
