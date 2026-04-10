package com.votreecole.projet_spring.service;

import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.model.Role;
import com.votreecole.projet_spring.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UtilisateurService {

    private final UtilisateurRepository utilisateurRepository;
    private final PasswordEncoder passwordEncoder;

    // Tous les utilisateurs
    public List<Utilisateur> getTousLesUtilisateurs() {
        return utilisateurRepository.findAll();
    }

    // Un utilisateur par ID
    public Utilisateur getUtilisateurParId(UUID id) {
        return utilisateurRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
    }

    // Tous les étudiants
    public List<Utilisateur> getLesEtudiants() {
        return utilisateurRepository.findByRole(Role.ETUDIANT);
    }

    // Tous les professeurs
    public List<Utilisateur> getLesProfesseurs() {
        return utilisateurRepository.findByRole(Role.PROFESSEUR);
    }

    // Modifier le profil
    public Utilisateur modifierProfil(UUID id, String nom, String prenom, String motDePasse) {
        Utilisateur utilisateur = utilisateurRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        if (nom != null && !nom.isEmpty()) {
            utilisateur.setNom(nom);
        }
        if (prenom != null && !prenom.isEmpty()) {
            utilisateur.setPrenom(prenom);
        }
        if (motDePasse != null && !motDePasse.isEmpty()) {
            utilisateur.setMotDePasse(passwordEncoder.encode(motDePasse));
        }

        return utilisateurRepository.save(utilisateur);
    }

    // Désactiver un compte
    public void desactiverCompte(UUID id) {
        Utilisateur utilisateur = utilisateurRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        utilisateur.setEstActif(false);
        utilisateurRepository.save(utilisateur);
    }

    // Mon profil
    public Utilisateur getMonProfil(String email) {
        return utilisateurRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
    }
}