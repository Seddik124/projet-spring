package com.votreecole.projet_spring.service;

import com.votreecole.projet_spring.model.Cours;
import com.votreecole.projet_spring.model.CoursEtudiant;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.repository.CoursEtudiantRepository;
import com.votreecole.projet_spring.repository.CoursRepository;
import com.votreecole.projet_spring.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CoursService {

    private final CoursRepository coursRepository;
    private final CoursEtudiantRepository coursEtudiantRepository;
    private final UtilisateurRepository utilisateurRepository;

    // Créer un cours (prof seulement)
    public Cours creerCours(String titre, String description, UUID professeurId) {
        Utilisateur professeur = utilisateurRepository.findById(professeurId)
                .orElseThrow(() -> new RuntimeException("Professeur non trouvé"));

        Cours cours = new Cours();
        cours.setTitre(titre);
        cours.setDescription(description);
        cours.setProfesseur(professeur);
        cours.setCodeAcces(genererCodeAcces());
        cours.setEstActif(true);

        return coursRepository.save(cours);
    }

    // Liste de tous les cours actifs
    public List<Cours> getTousLesCours() {
        return coursRepository.findByEstActifTrue();
    }

    // Cours d'un professeur
    public List<Cours> getCoursDuProfesseur(UUID professeurId) {
        Utilisateur professeur = utilisateurRepository.findById(professeurId)
                .orElseThrow(() -> new RuntimeException("Professeur non trouvé"));
        return coursRepository.findByProfesseur(professeur);
    }

    // Un cours par ID
    public Cours getCoursParId(UUID id) {
        return coursRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cours non trouvé"));
    }

    // Étudiant rejoint un cours avec le code d'accès
    public CoursEtudiant rejoindreCours(String codeAcces, UUID etudiantId) {
        Cours cours = coursRepository.findByCodeAcces(codeAcces)
                .orElseThrow(() -> new RuntimeException("Code d'accès invalide"));

        Utilisateur etudiant = utilisateurRepository.findById(etudiantId)
                .orElseThrow(() -> new RuntimeException("Étudiant non trouvé"));

        if (coursEtudiantRepository.existsByCoursAndEtudiant(cours, etudiant)) {
            throw new RuntimeException("Vous êtes déjà inscrit à ce cours");
        }

        CoursEtudiant inscription = new CoursEtudiant();
        inscription.setCours(cours);
        inscription.setEtudiant(etudiant);

        return coursEtudiantRepository.save(inscription);
    }

    // Cours d'un étudiant
    public List<CoursEtudiant> getCoursDeLetudiant(UUID etudiantId) {
        Utilisateur etudiant = utilisateurRepository.findById(etudiantId)
                .orElseThrow(() -> new RuntimeException("Étudiant non trouvé"));
        return coursEtudiantRepository.findByEtudiant(etudiant);
    }

    // Supprimer un cours
    public void supprimerCours(UUID id) {
        Cours cours = coursRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cours non trouvé"));
        cours.setEstActif(false);
        coursRepository.save(cours);
    }

    // Générer un code d'accès unique de 6 caractères
    private String genererCodeAcces() {
        String code;
        do {
            code = UUID.randomUUID().toString().substring(0, 6).toUpperCase();
        } while (coursRepository.findByCodeAcces(code).isPresent());
        return code;
    }
}