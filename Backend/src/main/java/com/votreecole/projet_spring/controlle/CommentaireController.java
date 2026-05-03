package com.votreecole.projet_spring.controlle;

import com.votreecole.projet_spring.dto.CommentaireDTO;
import com.votreecole.projet_spring.model.Commentaire;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.service.CommentaireService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CommentaireController {

    private final CommentaireService commentaireService;

    // ============ PRINCIPAL ENDPOINTS - /publications/{publicationId}/commentaires
    // ============

    // Créer un commentaire sur une publication
    @PostMapping("/publications/{publicationId}/commentaires")
    public ResponseEntity<CommentaireDTO> createCommentaire(
            @PathVariable UUID publicationId,
            @RequestBody Map<String, Object> body,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        if (utilisateur == null) {
            return ResponseEntity.status(401).build();
        }

        String contenu = (String) body.get("contenu");
        if (contenu == null || contenu.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        CommentaireDTO commentaire = commentaireService.createCommentaireDTO(
                contenu, publicationId, utilisateur.getId());

        return ResponseEntity.ok(commentaire);
    }

    // Récupérer les commentaires d'une publication
    @GetMapping("/publications/{publicationId}/commentaires")
    public ResponseEntity<List<CommentaireDTO>> getCommentairesByPublication(@PathVariable UUID publicationId) {
        List<CommentaireDTO> commentaires = commentaireService.getCommentairesDTOByPublication(publicationId);
        return ResponseEntity.ok(commentaires);
    }

    // Supprimer un commentaire
    @DeleteMapping("/publications/{publicationId}/commentaires/{commentaireId}")
    public ResponseEntity<Void> deleteCommentaire(
            @PathVariable UUID publicationId,
            @PathVariable UUID commentaireId,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        if (utilisateur == null) {
            return ResponseEntity.status(401).build();
        }

        Commentaire commentaire = commentaireService.getCommentaireById(commentaireId);

        // Vérifier que le commentaire appartient à la publication
        if (!commentaire.getPublication().getId().equals(publicationId)) {
            return ResponseEntity.status(404).build();
        }

        // Vérifier que l'utilisateur est l'auteur du commentaire ou un administrateur
        if (!commentaire.getAuteur().getId().equals(utilisateur.getId())) {
            return ResponseEntity.status(403).build();
        }

        commentaireService.deleteCommentaire(commentaireId);
        return ResponseEntity.noContent().build();
    }

    // ============ BACKWARD COMPATIBILITY ENDPOINTS - /posts/{postId}/comments
    // ============

    // Alias pour compatibilité avec l'ancien endpoint
    @PostMapping("/posts/{postId}/comments")
    public ResponseEntity<CommentaireDTO> createCommentaireSurPost(
            @PathVariable UUID postId,
            @RequestBody Map<String, Object> body,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        return createCommentaire(postId, body, utilisateur);
    }

    @GetMapping("/posts/{postId}/comments")
    public ResponseEntity<List<CommentaireDTO>> getCommentairesByPost(@PathVariable UUID postId) {
        return getCommentairesByPublication(postId);
    }

    @DeleteMapping("/posts/{postId}/comments/{commentId}")
    public ResponseEntity<Void> deleteCommentaireSurPost(
            @PathVariable UUID postId,
            @PathVariable UUID commentId,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        return deleteCommentaire(postId, commentId, utilisateur);
    }
}