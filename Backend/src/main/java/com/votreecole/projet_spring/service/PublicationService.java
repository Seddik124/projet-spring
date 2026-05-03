package com.votreecole.projet_spring.service;

import com.votreecole.projet_spring.dto.PublicationDTO;
import com.votreecole.projet_spring.model.Publication;
import com.votreecole.projet_spring.model.Cours;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.repository.PublicationRepository;
import com.votreecole.projet_spring.repository.CoursRepository;
import com.votreecole.projet_spring.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PublicationService {

    private final PublicationRepository publicationRepository;
    private final CoursRepository coursRepository;
    private final UtilisateurRepository utilisateurRepository;
    private final FileStorageService fileStorageService;
    private final NotificationService notificationService;

    @Transactional(readOnly = true)
    public List<PublicationDTO> getAllPublications() {
        List<Object[]> results = publicationRepository.findAllPublicationsWithLikesCount();
        return results.stream().map(this::mapToPublicationDTO).toList();
    }

    @Transactional(readOnly = true)
    public List<PublicationDTO> getPublicationsByCours(UUID coursId) {
        List<Publication> publications = publicationRepository.findByCoursId(coursId);
        // Since we need DTOs, but for simplicity, map them. But actually, since DTO is
        // for all, perhaps create a similar query.
        // For now, map the entities to DTOs, but without likes count for simplicity.
        return publications.stream().map(this::mapPublicationToDTO).toList();
    }

    private PublicationDTO mapPublicationToDTO(Publication p) {
        PublicationDTO dto = new PublicationDTO();
        dto.setId(p.getId());
        dto.setTitre(p.getTitre());
        dto.setDescription(p.getDescription());
        dto.setFichierUrl(p.getFichierUrl());
        dto.setType(p.getType());
        dto.setEstApprouve(p.getEstApprouve());
        dto.setPublieLe(p.getPublieLe());
        dto.setAuteurId(p.getAuteur().getId());
        dto.setAuteurNom(p.getAuteur().getNom());
        dto.setCoursId(p.getCours() != null ? p.getCours().getId() : null);
        dto.setCoursNom(p.getCours() != null ? p.getCours().getTitre() : null);
        dto.setLikesCount(0); // likes count not fetched
        return dto;
    }

    private PublicationDTO mapToPublicationDTO(Object[] row) {
        return new PublicationDTO(
                (UUID) row[0], // id
                (String) row[1], // titre
                (String) row[2], // description
                (String) row[3], // fichierUrl
                (String) row[4], // type
                (Boolean) row[5], // estApprouve
                (java.time.LocalDateTime) row[6], // publieLe
                (UUID) row[7], // auteurId
                (String) row[8], // auteurNom
                (UUID) row[9], // coursId
                (String) row[10], // coursNom
                ((Long) row[11]).intValue(), // likesCount
                ((Long) row[12]).intValue() // commentsCount
        );
    }

    public Publication getPublicationById(UUID id) {
        return publicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Publication non trouvée"));
    }

    public Publication createPublication(String titre, String description, UUID auteurId, UUID coursId) {
        return createPublication(titre, description, auteurId, coursId, null, null);
    }

    public Publication createPublication(String titre, String description, UUID auteurId, UUID coursId,
            MultipartFile fichier, String type) {
        Utilisateur auteur = utilisateurRepository.findById(auteurId)
                .orElseThrow(() -> new RuntimeException("Auteur non trouvé"));

        Publication publication = new Publication();
        publication.setTitre(titre);
        publication.setDescription(description);
        publication.setAuteur(auteur);
        publication.setEstApprouve(true);

        if (coursId != null) {
            Cours cours = coursRepository.findById(coursId)
                    .orElseThrow(() -> new RuntimeException("Cours non trouvé"));
            publication.setCours(cours);
        }

        if (fichier != null && !fichier.isEmpty()) {
            String fileUrl = fileStorageService.store(fichier, "posts");
            publication.setFichierUrl(fileUrl);
            publication.setType(type != null ? type : fichier.getContentType());
        }

        Publication saved = publicationRepository.save(publication);
        notificationService.creerNotification(auteur, "Post published: " + titre, "post", "/posts/" + saved.getId());
        return saved;
    }

    public Publication updatePublication(UUID id, String titre, String description) {
        Publication publication = getPublicationById(id);
        publication.setTitre(titre);
        publication.setDescription(description);
        return publicationRepository.save(publication);
    }

    public void deletePublication(UUID id) {
        publicationRepository.deleteById(id);
    }

    public List<Publication> getPublicationsByAuteur(UUID auteurId) {
        return publicationRepository.findByAuteurId(auteurId);
    }
}