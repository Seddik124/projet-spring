package com.votreecole.projet_spring.controlle;

import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.service.UtilisateurService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/utilisateurs")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class UtilisateurController {

    private final UtilisateurService utilisateurService;

    // Mon profil
    @GetMapping("/moi")
    public ResponseEntity<Utilisateur> getMonProfil(
            @AuthenticationPrincipal Utilisateur utilisateur) {
        return ResponseEntity.ok(
                utilisateurService.getMonProfil(utilisateur.getEmail())
        );
    }

    // Modifier mon profil
    @PutMapping("/moi")
    public ResponseEntity<Utilisateur> modifierMonProfil(
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        return ResponseEntity.ok(utilisateurService.modifierProfil(
                utilisateur.getId(),
                body.get("nom"),
                body.get("prenom"),
                body.get("motDePasse")
        ));
    }

    // Liste tous les utilisateurs (admin seulement)
    @GetMapping
    public ResponseEntity<List<Utilisateur>> getTousLesUtilisateurs() {
        return ResponseEntity.ok(utilisateurService.getTousLesUtilisateurs());
    }

    // Un utilisateur par ID
    @GetMapping("/{id}")
    public ResponseEntity<Utilisateur> getUtilisateurParId(@PathVariable UUID id) {
        return ResponseEntity.ok(utilisateurService.getUtilisateurParId(id));
    }

    // Liste des étudiants
    @GetMapping("/etudiants")
    public ResponseEntity<List<Utilisateur>> getLesEtudiants() {
        return ResponseEntity.ok(utilisateurService.getLesEtudiants());
    }

    // Liste des professeurs
    @GetMapping("/professeurs")
    public ResponseEntity<List<Utilisateur>> getLesProfesseurs() {
        return ResponseEntity.ok(utilisateurService.getLesProfesseurs());
    }

    // Désactiver un compte (admin seulement)
    @DeleteMapping("/{id}")
    public ResponseEntity<String> desactiverCompte(@PathVariable UUID id) {
        utilisateurService.desactiverCompte(id);
        return ResponseEntity.ok("Compte désactivé avec succès");
    }
}
