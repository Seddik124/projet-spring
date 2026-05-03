package com.votreecole.projet_spring.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PublicationDTO {
    private UUID id;
    private String titre;
    private String description;
    private String fichierUrl;
    private String type;
    private Boolean estApprouve;
    private LocalDateTime publieLe;
    private UUID auteurId;
    private String auteurNom;
    private UUID coursId;
    private String coursNom;
    private int likesCount;
    private int commentsCount;
}