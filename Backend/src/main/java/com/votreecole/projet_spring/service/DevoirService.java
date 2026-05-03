package com.votreecole.projet_spring.service;

import com.votreecole.projet_spring.model.Cours;
import com.votreecole.projet_spring.model.Devoir;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.repository.CoursRepository;
import com.votreecole.projet_spring.repository.DevoirRepository;
import com.votreecole.projet_spring.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DevoirService {

    private final DevoirRepository repository;
    private final CoursRepository coursRepository;
    private final UtilisateurRepository utilisateurRepository;
    private final FileStorageService fileStorageService;
    private final NotificationService notificationService;

    public Devoir ajouter(Devoir d) {
        return repository.save(d);
    }

    public Devoir ajouterAvecFichier(String titre, String consigne, LocalDateTime dateLimite, Float noteMax,
            UUID coursId, UUID professeurId, MultipartFile fichier) {
        Cours cours = coursRepository.findById(coursId)
                .orElseThrow(() -> new RuntimeException("Cours non trouvé"));

        Utilisateur professeur = utilisateurRepository.findById(professeurId)
                .orElseThrow(() -> new RuntimeException("Professeur non trouvé"));

        Devoir devoir = new Devoir();
        devoir.setTitre(titre);
        devoir.setConsigne(consigne);
        devoir.setCours(cours);
        devoir.setProfesseur(professeur);
        devoir.setDateLimite(dateLimite);
        devoir.setNoteMax(noteMax);

        if (fichier != null && !fichier.isEmpty()) {
            String url = fileStorageService.store(fichier, "assignments");
            devoir.setFichierUrl(url);
        }

        Devoir saved = repository.save(devoir);
        notificationService.creerNotification(professeur, "Assignment created: " + titre, "assignment",
                "/assignments/" + saved.getId());
        return saved;
    }

    public List<Devoir> tous() {
        return repository.findAll();
    }

    public Devoir getById(UUID id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Devoir non trouvé"));
    }

    public Devoir modifier(UUID id, Devoir nouveau) {
        Devoir d = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Devoir non trouvé"));
        d.setTitre(nouveau.getTitre());
        d.setConsigne(nouveau.getConsigne());
        d.setDateLimite(nouveau.getDateLimite());
        return repository.save(d);
    }

    public void supprimer(UUID id) {
        repository.deleteById(id);
    }
}