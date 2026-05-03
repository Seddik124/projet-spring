package com.votreecole.projet_spring.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String email;
    private String motDePasse;

    // Explicit getters and setters
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getMotDePasse() { return motDePasse; }
    public void setMotDePasse(String motDePasse) { this.motDePasse = motDePasse; }
}