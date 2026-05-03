package com.votreecole.projet_spring.repository;

import com.votreecole.projet_spring.model.TypeVote;
import com.votreecole.projet_spring.model.Vote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface VoteRepository extends JpaRepository<Vote, UUID> {
    Optional<Vote> findByUtilisateurIdAndPublicationId(UUID utilisateurId, UUID publicationId);

    List<Vote> findByPublicationId(UUID publicationId);

    long countByPublicationIdAndTypeVote(UUID publicationId, TypeVote typeVote);
}
