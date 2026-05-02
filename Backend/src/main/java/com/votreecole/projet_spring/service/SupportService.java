package com.votreecole.projet_spring.service;

import com.votreecole.projet_spring.model.Cours;
import com.votreecole.projet_spring.model.Support;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.repository.SupportRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class SupportService {

    private final SupportRepository supportRepository;

    public Support ajouterSupport(Support support) {
        return supportRepository.save(support);
    }

    public List<Support> getSupportsDuCours(Cours cours) {
        return supportRepository.findByCours(cours);
    }

    public Support getSupportParId(UUID id) {
        return supportRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Support non trouvé"));
    }

    public void supprimerSupport(UUID id) {
        supportRepository.deleteById(id);
    }
}