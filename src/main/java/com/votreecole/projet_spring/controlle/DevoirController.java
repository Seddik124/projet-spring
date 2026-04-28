package com.votreecole.projet_spring.controlle;

import com.votreecole.projet_spring.model.Devoir;
import entity.DevoirService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/devoirs")
public class DevoirController {
    @Autowired
    private DevoirService service;
    @PostMapping
    public Devoir ajouter(@RequestBody Devoir d){
        return service.ajouter(d);
    }
    @GetMapping
    public List<Devoir> tous(){
        return.service.tous();
    }
}
