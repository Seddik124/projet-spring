package com.votreecole.projet_spring.controlle;

import com.votreecole.projet_spring.model.Cours;
import com.votreecole.projet_spring.model.CoursEtudiant;
import com.votreecole.projet_spring.model.Publication;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.service.CoursService;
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
@RequestMapping("/api/cours")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CoursController {

    private final CoursService coursService;
    private final PublicationService publicationService;

    // Créer un cours
    @PostMapping
    public ResponseEntity<Cours> creerCours(
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        Cours cours = coursService.creerCours(
                body.get("titre"),
                body.get("description"),
                utilisateur.getId());
        return ResponseEntity.ok(cours);
    }

    // Liste tous les cours
    @GetMapping
    public ResponseEntity<List<Cours>> getTousLesCours() {
        return ResponseEntity.ok(coursService.getTousLesCours());
    }

    // Un cours par ID
    @GetMapping("/{id}")
    public ResponseEntity<Cours> getCoursParId(@PathVariable UUID id) {
        return ResponseEntity.ok(coursService.getCoursParId(id));
    }

    // Mes cours (prof)
    @GetMapping("/mes-cours")
    public ResponseEntity<List<Cours>> getMesCours(
            @AuthenticationPrincipal Utilisateur utilisateur) {
        return ResponseEntity.ok(coursService.getCoursDuProfesseur(utilisateur.getId()));
    }

    // Rejoindre un cours avec code d'accès (étudiant)
    @PostMapping("/rejoindre")
    public ResponseEntity<CoursEtudiant> rejoindreCours(
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        CoursEtudiant inscription = coursService.rejoindreCours(
                body.get("codeAcces"),
                utilisateur.getId());
        return ResponseEntity.ok(inscription);
    }

    // Mes cours (étudiant)
    @GetMapping("/mes-inscriptions")
    public ResponseEntity<List<CoursEtudiant>> getMesInscriptions(
            @AuthenticationPrincipal Utilisateur utilisateur) {
        return ResponseEntity.ok(coursService.getCoursDeLetudiant(utilisateur.getId()));
    }

    // Supprimer un cours
    @DeleteMapping("/{id}")
    public ResponseEntity<String> supprimerCours(@PathVariable UUID id) {
        coursService.supprimerCours(id);
        return ResponseEntity.ok("Cours supprimé avec succès");
    }

    // Upload material for a course
    @PostMapping(value = "/{courseId}/materials", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Publication> uploadCourseMaterial(
            @PathVariable UUID courseId,
            @RequestParam String titre,
            @RequestParam(required = false) String description,
            @RequestParam(required = false) MultipartFile fichier,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        Publication material = publicationService.createPublication(
                titre,
                description != null ? description : "",
                utilisateur.getId(),
                courseId,
                fichier,
                fichier != null ? fichier.getContentType() : null);

        return ResponseEntity.ok(material);
    }
}