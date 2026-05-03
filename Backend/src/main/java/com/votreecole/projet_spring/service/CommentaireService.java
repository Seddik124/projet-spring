package com.votreecole.projet_spring.service;

import com.votreecole.projet_spring.dto.CommentaireDTO;
import com.votreecole.projet_spring.model.Commentaire;
import com.votreecole.projet_spring.model.Publication;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.repository.CommentaireRepository;
import com.votreecole.projet_spring.repository.PublicationRepository;
import com.votreecole.projet_spring.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CommentaireService {

    private final CommentaireRepository commentaireRepository;
    private final PublicationRepository publicationRepository;
    private final UtilisateurRepository utilisateurRepository;

    public List<Commentaire> getAllCommentaires() {
        return commentaireRepository.findAllByOrderByEcritLeDesc();
    }

    public Commentaire getCommentaireById(UUID id) {
        return commentaireRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Commentaire non trouvé"));
    }

    public Commentaire createCommentaire(String contenu, UUID publicationId, UUID auteurId) {
        Publication publication = publicationRepository.findById(publicationId)
                .orElseThrow(() -> new RuntimeException("Publication non trouvée"));

        Utilisateur auteur = utilisateurRepository.findById(auteurId)
                .orElseThrow(() -> new RuntimeException("Auteur non trouvé"));

        Commentaire commentaire = new Commentaire();
        commentaire.setContenu(contenu);
        commentaire.setPublication(publication);
        commentaire.setAuteur(auteur);

        return commentaireRepository.save(commentaire);
    }

    public Commentaire updateCommentaire(UUID id, String contenu) {
        Commentaire commentaire = getCommentaireById(id);
        commentaire.setContenu(contenu);
        return commentaireRepository.save(commentaire);
    }

    public void deleteCommentaire(UUID id) {
        commentaireRepository.deleteById(id);
    }

    public List<Commentaire> getCommentairesByPublication(UUID publicationId) {
        return commentaireRepository.findByPublicationId(publicationId);
    }

    public List<Commentaire> getCommentairesByAuteur(UUID auteurId) {
        return commentaireRepository.findByAuteurId(auteurId);
    }

    // DTO methods to avoid LazyInitializationException
    public List<CommentaireDTO> getCommentairesDTOByPublication(UUID publicationId) {
        return getCommentairesByPublication(publicationId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public CommentaireDTO createCommentaireDTO(String contenu, UUID publicationId, UUID auteurId) {
        Commentaire commentaire = createCommentaire(contenu, publicationId, auteurId);
        return convertToDTO(commentaire);
    }

    private CommentaireDTO convertToDTO(Commentaire commentaire) {
        return new CommentaireDTO(
                commentaire.getId(),
                commentaire.getContenu(),
                commentaire.getEcritLe(),
                commentaire.getAuteur().getId(),
                commentaire.getAuteur().getNom(),
                commentaire.getAuteur().getPrenom(),
                commentaire.getPublication().getId());
    }
}