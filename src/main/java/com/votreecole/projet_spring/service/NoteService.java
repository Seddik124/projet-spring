package com.votreecole.projet_spring.service;

import com.votreecole.projet_spring.model.Rendu;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.repository.NoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NoteService {

    private final NoteRepository noteRepository;

    public List<Rendu> getNotesEtudiant(Utilisateur etudiant) {
        return noteRepository.findByEtudiant(etudiant);
    }

    public Rendu sauvegarderNote(Rendu rendu) {
        return noteRepository.save(rendu);
    }
}