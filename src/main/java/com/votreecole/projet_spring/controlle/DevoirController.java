package com.votreecole.projet_spring.controlle;

import com.votreecole.projet_spring.model.Devoir;
import com.votreecole.projet_spring.service.DevoirService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/devoirs")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DevoirController {

    private final DevoirService service;

    @PostMapping
    public ResponseEntity<Devoir> ajouter(@RequestBody Devoir d) {
        return ResponseEntity.ok(service.ajouter(d));
    }

    @GetMapping
    public ResponseEntity<List<Devoir>> tous() {
        return ResponseEntity.ok(service.tous());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Devoir> getById(@PathVariable UUID id) {
        return ResponseEntity.ok(service.getById(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> supprimer(@PathVariable UUID id) {
        service.supprimer(id);
        return ResponseEntity.ok("Devoir supprimé");
    }
}