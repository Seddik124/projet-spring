package com.votreecole.projet_spring.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "devoir")
@Data @NoArgsConstructor @AllArgsConstructor
public class Devoir {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "cours_id", nullable = false)
    private Cours cours;

    @ManyToOne
    @JoinColumn(name = "professeur_id", nullable = false)
    private Utilisateur professeur;

    @Column(nullable = false)
    private String titre;

    @Column(columnDefinition = "TEXT")
    private String consigne;

    private String fichierUrl;
    private Float noteMax;
    private LocalDateTime dateLimite;

    @CreationTimestamp
    private LocalDateTime creeLe;
}
