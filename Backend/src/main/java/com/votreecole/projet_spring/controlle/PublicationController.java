package com.votreecole.projet_spring.controlle;

import com.votreecole.projet_spring.dto.PublicationDTO;
import com.votreecole.projet_spring.model.Publication;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.service.PublicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/publications")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class PublicationController {

    private final PublicationService publicationService;

    // Toutes les publications
    @GetMapping
    public ResponseEntity<List<PublicationDTO>> getAllPublications() {
        return ResponseEntity.ok(publicationService.getAllPublications());
    }

    // Publications par cours
    @GetMapping("/cours/{coursId}")
    public ResponseEntity<List<PublicationDTO>> getPublicationsByCours(@PathVariable UUID coursId) {
        return ResponseEntity.ok(publicationService.getPublicationsByCours(coursId));
    }

    // Publication par ID
    @GetMapping("/{id}")
    public ResponseEntity<Publication> getPublicationById(@PathVariable UUID id) {
        return ResponseEntity.ok(publicationService.getPublicationById(id));
    }

    // Créer une publication (multipart - handles both text and files)
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Publication> createPublication(
            @RequestParam String titre,
            @RequestParam String description,
            @RequestParam(required = false) UUID coursId,
            @RequestParam(required = false) MultipartFile fichier,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        Publication publication = publicationService.createPublication(
                titre, description, utilisateur.getId(), coursId, fichier, null);

        return ResponseEntity.ok(publication);
    }

    // Créer une publication (JSON - for simple text posts)
    @PostMapping(value = "/text", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Publication> createTextPublication(
            @RequestBody Map<String, Object> body,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        String titre = (String) body.get("titre");
        String description = (String) body.get("description");
        UUID coursId = body.get("coursId") != null ? UUID.fromString((String) body.get("coursId")) : null;

        Publication publication = publicationService.createPublication(
                titre, description, utilisateur.getId(), coursId);

        return ResponseEntity.ok(publication);
    }

    // Modifier une publication
    @PutMapping("/{id}")
    public ResponseEntity<Publication> updatePublication(
            @PathVariable UUID id,
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        // TODO: Add authorization check to ensure user owns the publication

        Publication publication = publicationService.updatePublication(
                id, body.get("titre"), body.get("description"));

        return ResponseEntity.ok(publication);
    }

    // Supprimer une publication
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePublication(
            @PathVariable UUID id,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        // TODO: Add authorization check to ensure user owns the publication

        publicationService.deletePublication(id);
        return ResponseEntity.noContent().build();
    }

    // Publications par auteur
    @GetMapping("/auteur/{auteurId}")
    public ResponseEntity<List<Publication>> getPublicationsByAuteur(@PathVariable UUID auteurId) {
        return ResponseEntity.ok(publicationService.getPublicationsByAuteur(auteurId));
    }
}