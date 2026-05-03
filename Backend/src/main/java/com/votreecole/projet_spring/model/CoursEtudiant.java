package com.votreecole.projet_spring.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "cours_etudiant", uniqueConstraints = @UniqueConstraint(columnNames = { "cours_id", "etudiant_id" }))
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CoursEtudiant {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "cours_id", nullable = false)
    private Cours cours;

    @ManyToOne
    @JoinColumn(name = "etudiant_id", nullable = false)
    private Utilisateur etudiant;

    @CreationTimestamp
    private LocalDateTime inscritLe;

    // Explicit getters and setters
    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public Cours getCours() {
        return cours;
    }

    public void setCours(Cours cours) {
        this.cours = cours;
    }

    public Utilisateur getEtudiant() {
        return etudiant;
    }

    public void setEtudiant(Utilisateur etudiant) {
        this.etudiant = etudiant;
    }

    public LocalDateTime getInscritLe() {
        return inscritLe;
    }

    public void setInscritLe(LocalDateTime inscritLe) {
        this.inscritLe = inscritLe;
    }
}