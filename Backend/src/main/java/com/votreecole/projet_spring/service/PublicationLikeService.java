package com.votreecole.projet_spring.service;

import com.votreecole.projet_spring.model.Publication;
import com.votreecole.projet_spring.model.PublicationLike;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.repository.PublicationLikeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PublicationLikeService {

    private final PublicationLikeRepository likeRepository;

    public boolean toggleLike(Publication publication, Utilisateur utilisateur) {
        Optional<PublicationLike> existing = likeRepository.findByPublicationAndUtilisateur(publication, utilisateur);
        if (existing.isPresent()) {
            likeRepository.delete(existing.get());
            return false;
        }
        PublicationLike like = new PublicationLike();
        like.setPublication(publication);
        like.setUtilisateur(utilisateur);
        likeRepository.save(like);
        return true;
    }

    public long getLikesCount(Publication publication) {
        return likeRepository.countByPublication(publication);
    }
}
