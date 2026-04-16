package com.votreecole.projet_spring.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "publication")
@Data @NoArgsConstructor @AllArgsConstructor
public class Publication {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "auteur_id", nullable = false)
    private Utilisateur auteur;

    @ManyToOne
    @JoinColumn(name = "cours_id")
    private Cours cours;

    @Column(nullable = false)
    private String titre;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String fichierUrl;
    private String type;

    @Column(nullable = false)
    private Boolean estApprouve = false;

    @ManyToOne
    @JoinColumn(name = "approuve_par")
    private Utilisateur approvePar;

    @CreationTimestamp
    private LocalDateTime publieLe;
}
