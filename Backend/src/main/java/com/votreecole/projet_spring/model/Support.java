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
@Data
@NoArgsConstructor
@AllArgsConstructor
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

    public Utilisateur getUploadePar() {
        return uploadePar;
    }

    public void setUploadePar(Utilisateur uploadePar) {
        this.uploadePar = uploadePar;
    }

    public String getTitre() {
        return titre;
    }

    public void setTitre(String titre) {
        this.titre = titre;
    }

    public String getFichierUrl() {
        return fichierUrl;
    }

    public void setFichierUrl(String fichierUrl) {
        this.fichierUrl = fichierUrl;
    }

    public String getTypeFichier() {
        return typeFichier;
    }

    public void setTypeFichier(String typeFichier) {
        this.typeFichier = typeFichier;
    }

    public Long getTailleOctets() {
        return tailleOctets;
    }

    public void setTailleOctets(Long tailleOctets) {
        this.tailleOctets = tailleOctets;
    }

    public LocalDateTime getUploadeLe() {
        return uploadeLe;
    }

    public void setUploadeLe(LocalDateTime uploadeLe) {
        this.uploadeLe = uploadeLe;
    }
}
