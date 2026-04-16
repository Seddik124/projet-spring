package com.votreecole.projet_spring.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "support")
@Data @NoArgsConstructor @AllArgsConstructor
public class Support {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "cours_id", nullable = false)
    private Cours cours;

    @ManyToOne
    @JoinColumn(name = "uploade_par", nullable = false)
    private Utilisateur uploadePar;

    @Column(nullable = false)
    private String titre;

    private String fichierUrl;
    private String typeFichier;
    private Long tailleOctets;

    @CreationTimestamp
    private LocalDateTime uploadeLe;
}
