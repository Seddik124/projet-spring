package com.votreecole.projet_spring.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import com.votreecole.projet_spring.model.PublicationLike;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "publication")
@Data
@NoArgsConstructor
@AllArgsConstructor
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

    @OneToMany(mappedBy = "publication", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    @JsonIgnoreProperties("publication")
    private List<PublicationLike> likes = new ArrayList<>();

    @OneToMany(mappedBy = "publication", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    @JsonIgnoreProperties("publication")
    private List<Commentaire> commentaires = new ArrayList<>();

    @Column(nullable = false)
    private Boolean estApprouve = false;

    @ManyToOne
    @JoinColumn(name = "approuve_par")
    private Utilisateur approvePar;

    @CreationTimestamp
    private LocalDateTime publieLe;

    // Explicit getters and setters
    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public Utilisateur getAuteur() {
        return auteur;
    }

    public void setAuteur(Utilisateur auteur) {
        this.auteur = auteur;
    }

    public Cours getCours() {
        return cours;
    }

    public void setCours(Cours cours) {
        this.cours = cours;
    }

    public String getTitre() {
        return titre;
    }

    public void setTitre(String titre) {
        this.titre = titre;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getFichierUrl() {
        return fichierUrl;
    }

    public void setFichierUrl(String fichierUrl) {
        this.fichierUrl = fichierUrl;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public List<PublicationLike> getLikes() {
        return likes;
    }

    public void setLikes(List<PublicationLike> likes) {
        this.likes = likes;
    }

    public List<Commentaire> getCommentaires() {
        return commentaires;
    }

    public void setCommentaires(List<Commentaire> commentaires) {
        this.commentaires = commentaires;
    }

    public Boolean getEstApprouve() {
        return estApprouve;
    }

    public void setEstApprouve(Boolean estApprouve) {
        this.estApprouve = estApprouve;
    }

    public Utilisateur getApprovePar() {
        return approvePar;
    }

    public void setApprovePar(Utilisateur approvePar) {
        this.approvePar = approvePar;
    }

    public LocalDateTime getPublieLe() {
        return publieLe;
    }

    public void setPublieLe(LocalDateTime publieLe) {
        this.publieLe = publieLe;
    }
}
