package com.votreecole.projet_spring.controlle;

import com.votreecole.projet_spring.dto.PublicationDTO;
import com.votreecole.projet_spring.model.Publication;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.service.PublicationLikeService;
import com.votreecole.projet_spring.service.PublicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class PostController {

    private final PublicationService publicationService;
    private final PublicationLikeService likeService;

    @GetMapping
    public ResponseEntity<List<PublicationDTO>> getAllPosts() {
        return ResponseEntity.ok(publicationService.getAllPublications());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Publication> getPostById(@PathVariable UUID id) {
        return ResponseEntity.ok(publicationService.getPublicationById(id));
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Publication> createPost(
            @RequestParam String titre,
            @RequestParam String description,
            @RequestParam(required = false) UUID coursId,
            @RequestParam(required = false) MultipartFile fichier,
            @AuthenticationPrincipal Utilisateur utilisateur) {
        Publication publication = publicationService.createPublication(titre, description, utilisateur.getId(), coursId,
                fichier, null);
        return ResponseEntity.ok(publication);
    }

    @PostMapping("/{id}/like")
    public ResponseEntity<Map<String, Object>> toggleLike(
            @PathVariable UUID id,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        Publication publication = publicationService.getPublicationById(id);
        boolean liked = likeService.toggleLike(publication, utilisateur);
        long likeCount = likeService.getLikesCount(publication);

        Map<String, Object> response = new HashMap<>();
        response.put("liked", liked);
        response.put("likesCount", likeCount);
        return ResponseEntity.ok(response);
    }
}
