package com.votreecole.projet_spring.service;
import com.votreecole.projet_spring.entity.Devoir;
import com.votreecole.projet_spring.repository.DevoirRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DevoirService {
    @Autowired
    private DevoirRepository repository;
    public Devoir ajouter(Devoir d){
        return repository.save(d);
    }
    public List<Devoir> tous() {
        return repository.findAll();
    }
    public Devoir modifier(Long id, Devoir nouveau){
        Devoir d = repository.findById(id).orElseThrow();
        d.setTitre(nouveau.getTitre());
        d.setDescription(nouveau.getDescription());
        d.setDateLimite(nouveau.getDateLimite());
        return repository.save(d);
    }
    public void supprimer(Long id){
        repository.deleteById(id);
    }
}
