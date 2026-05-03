package com.votreecole.projet_spring.controlle;

import com.votreecole.projet_spring.model.Rendu;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.service.NoteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/submissions")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SubmissionController {

    private final NoteService noteService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Rendu> submitAssignment(
            @RequestParam UUID devoirId,
            @RequestParam(required = false) MultipartFile fichier,
            @RequestParam(required = false) String commentaire,
            @AuthenticationPrincipal Utilisateur etudiant) {

        Rendu rendu = noteService.soumettreDevoir(devoirId, etudiant.getId(), fichier, commentaire);
        return ResponseEntity.ok(rendu);
    }

    @GetMapping("/student")
    public ResponseEntity<List<Rendu>> getStudentSubmissions(@AuthenticationPrincipal Utilisateur etudiant) {
        List<Rendu> rendus = noteService.getNotesEtudiant(etudiant);
        return ResponseEntity.ok(rendus);
    }

    @GetMapping("/assignment/{devoirId}")
    public ResponseEntity<List<Rendu>> getSubmissionsForAssignment(@PathVariable UUID devoirId) {
        List<Rendu> rendus = noteService.getRendusParDevoir(devoirId);
        return ResponseEntity.ok(rendus);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Rendu> getSubmissionById(@PathVariable UUID id) {
        Rendu rendu = noteService.getRenduById(id);
        return ResponseEntity.ok(rendu);
    }
}