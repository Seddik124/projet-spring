package com.votreecole.projet_spring.service;

import com.votreecole.projet_spring.model.Devoir;
import com.votreecole.projet_spring.model.Rendu;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.repository.DevoirRepository;
import com.votreecole.projet_spring.repository.NoteRepository;
import com.votreecole.projet_spring.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NoteService {

    private final NoteRepository noteRepository;
    private final DevoirRepository devoirRepository;
    private final UtilisateurRepository utilisateurRepository;
    private final Path uploadRoot = Paths.get("uploads", "submissions");

    public List<Rendu> getNotesEtudiant(Utilisateur etudiant) {
        return noteRepository.findByEtudiant(etudiant);
    }

    public Rendu sauvegarderNote(Rendu rendu) {
        return noteRepository.save(rendu);
    }

    public Rendu soumettreDevoir(UUID devoirId, UUID etudiantId, MultipartFile fichier, String commentaire) {
        // Check if student already submitted
        if (noteRepository.existsByDevoirIdAndEtudiantId(devoirId, etudiantId)) {
            throw new RuntimeException("You have already submitted this assignment");
        }

        Devoir devoir = devoirRepository.findById(devoirId)
                .orElseThrow(() -> new RuntimeException("Assignment not found"));

        Utilisateur etudiant = utilisateurRepository.findById(etudiantId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Rendu rendu = new Rendu();
        rendu.setDevoir(devoir);
        rendu.setEtudiant(etudiant);
        rendu.setCommentaire(commentaire);
        rendu.setEstCorrige(false);

        if (fichier != null && !fichier.isEmpty()) {
            try {
                // Create directory if it doesn't exist
                Files.createDirectories(uploadRoot);

                // Generate unique filename
                String originalFilename = fichier.getOriginalFilename();
                String extension = originalFilename != null && originalFilename.contains(".")
                        ? originalFilename.substring(originalFilename.lastIndexOf("."))
                        : "";
                String filename = UUID.randomUUID().toString() + extension;

                // Save file
                Path filePath = uploadRoot.resolve(filename);
                Files.copy(fichier.getInputStream(), filePath);

                rendu.setFichierUrl("/files/submissions/" + filename);
            } catch (IOException e) {
                throw new RuntimeException("Failed to save file: " + e.getMessage());
            }
        }

        return noteRepository.save(rendu);
    }

    public List<Rendu> getRendusParDevoir(UUID devoirId) {
        return noteRepository.findByDevoirId(devoirId);
    }

    public Rendu getRenduById(UUID id) {
        return noteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Submission not found"));
    }
}