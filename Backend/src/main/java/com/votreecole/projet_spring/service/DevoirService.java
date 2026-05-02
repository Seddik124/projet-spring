package com.votreecole.projet_spring.service;

import com.votreecole.projet_spring.model.Devoir;
import com.votreecole.projet_spring.repository.DevoirRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DevoirService {

    private final DevoirRepository repository;

    public Devoir ajouter(Devoir d) {
        return repository.save(d);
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