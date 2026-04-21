package com.votreecole.projet_spring.service;

import com.votreecole.projet_spring.repository.NoteRepository;
import entity.Note;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class NoteService {
    @Autowired
    private NoteRepository repo;public Note ajouter(Note n){
        return repo.save(n);
    }
}
