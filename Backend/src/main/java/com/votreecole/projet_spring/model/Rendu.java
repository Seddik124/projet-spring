package com.votreecole.projet_spring.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "rendu",
        uniqueConstraints = @UniqueConstraint(columnNames = {"devoir_id", "etudiant_id"}))
@Data @NoArgsConstructor @AllArgsConstructor
public class Rendu {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "devoir_id", nullable = false)
    private Devoir devoir;

    @ManyToOne
    @JoinColumn(name = "etudiant_id", nullable = false)
    private Utilisateur etudiant;

    private String fichierUrl;
    private Float note;

    @Column(columnDefinition = "TEXT")
    private String commentaire;

    @Column(nullable = false)
    private Boolean estCorrige = false;

    @CreationTimestamp
    private LocalDateTime renduLe;
}
