package com.votreecole.projet_spring.service;

import com.votreecole.projet_spring.model.TypeVote;
import com.votreecole.projet_spring.model.Vote;
import com.votreecole.projet_spring.model.Publication;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.repository.VoteRepository;
import com.votreecole.projet_spring.repository.PublicationRepository;
import com.votreecole.projet_spring.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class VoteService {

    private final VoteRepository voteRepository;
    private final PublicationRepository publicationRepository;
    private final UtilisateurRepository utilisateurRepository;

    public Vote votePublication(UUID utilisateurId, UUID publicationId, TypeVote typeVote) {
        Utilisateur utilisateur = utilisateurRepository.findById(utilisateurId)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        Publication publication = publicationRepository.findById(publicationId)
                .orElseThrow(() -> new RuntimeException("Publication non trouvée"));

        // Check if user already voted
        Optional<Vote> existingVote = voteRepository.findByUtilisateurIdAndPublicationId(utilisateurId, publicationId);

        if (existingVote.isPresent()) {
            Vote vote = existingVote.get();
            vote.setTypeVote(typeVote);
            return voteRepository.save(vote);
        } else {
            Vote vote = new Vote();
            vote.setUtilisateur(utilisateur);
            vote.setPublication(publication);
            vote.setTypeVote(typeVote);
            return voteRepository.save(vote);
        }
    }

    public void removeVote(UUID utilisateurId, UUID publicationId) {
        Optional<Vote> vote = voteRepository.findByUtilisateurIdAndPublicationId(utilisateurId, publicationId);
        vote.ifPresent(voteRepository::delete);
    }

    public long getLikeCount(UUID publicationId) {
        return voteRepository.countByPublicationIdAndTypeVote(publicationId, TypeVote.LIKE);
    }

    public long getDislikeCount(UUID publicationId) {
        return voteRepository.countByPublicationIdAndTypeVote(publicationId, TypeVote.DISLIKE);
    }

    public Optional<TypeVote> getUserVote(UUID utilisateurId, UUID publicationId) {
        return voteRepository.findByUtilisateurIdAndPublicationId(utilisateurId, publicationId)
                .map(Vote::getTypeVote);
    }

    public List<Vote> getVotesByPublication(UUID publicationId) {
        return voteRepository.findByPublicationId(publicationId);
    }
}
