package com.votreecole.projet_spring.controlle;

import com.votreecole.projet_spring.model.Cours;
import com.votreecole.projet_spring.model.Support;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.repository.CoursRepository;
import com.votreecole.projet_spring.repository.UtilisateurRepository;
import com.votreecole.projet_spring.service.FileStorageService;
import com.votreecole.projet_spring.service.SupportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@RestController
@RequestMapping("/api/cours")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SupportController {

    private final SupportService supportService;
    private final CoursRepository coursRepository;
    private final UtilisateurRepository utilisateurRepository;
    private final FileStorageService fileStorageService;

    @PostMapping(value = "/{coursId}/supports", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Support> uploadMaterial(
            @PathVariable UUID coursId,
            @RequestParam String titre,
            @RequestParam(required = false) String description,
            @RequestParam MultipartFile fichier,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        Cours cours = coursRepository.findById(coursId)
                .orElseThrow(() -> new RuntimeException("Cours non trouvé"));

        Utilisateur uploader = utilisateurRepository.findById(utilisateur.getId())
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        String fileUrl = fileStorageService.store(fichier, "materials");

        Support support = new Support();
        support.setCours(cours);
        support.setUploadePar(uploader);
        support.setTitre(titre);
        support.setFichierUrl(fileUrl);
        support.setTypeFichier(fichier.getContentType());
        support.setTailleOctets(fichier.getSize());

        Support saved = supportService.ajouterSupport(support);
        return ResponseEntity.ok(saved);
    }
}
