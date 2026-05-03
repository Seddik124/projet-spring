package com.votreecole.projet_spring.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CommentaireDTO {
    private UUID id;
    private String contenu;
    private LocalDateTime ecritLe;
    private UUID auteurId;
    private String auteurNom;
    private String auteurPrenom;
    private UUID publicationId;
}