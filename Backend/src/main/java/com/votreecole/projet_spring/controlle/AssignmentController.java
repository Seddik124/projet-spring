package com.votreecole.projet_spring.controlle;

import com.votreecole.projet_spring.model.Devoir;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.service.DevoirService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/assignments")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AssignmentController {

    private final DevoirService devoirService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Devoir> createAssignment(
            @RequestParam String titre,
            @RequestParam(required = false) String consigne,
            @RequestParam(required = false) String dateLimite,
            @RequestParam(required = false) String noteMax,
            @RequestParam(required = false) UUID coursId,
            @RequestParam(required = false) MultipartFile fichier,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        LocalDateTime dueDate = null;
        if (dateLimite != null && !dateLimite.isBlank()) {
            try {
                dueDate = LocalDateTime.parse(dateLimite);
            } catch (DateTimeParseException ex) {
                dueDate = LocalDate.parse(dateLimite).atStartOfDay();
            }
        }

        Float maxPoints = null;
        if (noteMax != null && !noteMax.isBlank()) {
            try {
                maxPoints = Float.parseFloat(noteMax);
            } catch (NumberFormatException ignored) {
            }
        }

        Devoir saved = devoirService.ajouterAvecFichier(
                titre,
                consigne,
                dueDate,
                maxPoints,
                coursId,
                utilisateur.getId(),
                fichier);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public ResponseEntity<List<Devoir>> getAllAssignments() {
        return ResponseEntity.ok(devoirService.tous());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Devoir> getAssignmentById(@PathVariable UUID id) {
        return ResponseEntity.ok(devoirService.getById(id));
    }
}
