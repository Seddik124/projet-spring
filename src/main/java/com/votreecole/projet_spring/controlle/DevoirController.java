package com.votreecole.projet_spring.controlle;

import com.votreecole.projet_spring.model.Devoir;
import entity.DevoirService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/devoirs")
public class DevoirController {
    @Autowired
    private DevoirService service;
    @PostMapping
    public Devoir ajouter(@RequestBody Devoir d){
        return service.save(d);
    }
}
