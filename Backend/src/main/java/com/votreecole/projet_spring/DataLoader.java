package com.votreecole.projet_spring;

import com.votreecole.projet_spring.model.Cours;
import com.votreecole.projet_spring.model.Publication;
import com.votreecole.projet_spring.model.Role;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.repository.CoursRepository;
import com.votreecole.projet_spring.repository.PublicationRepository;
import com.votreecole.projet_spring.repository.UtilisateurRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final UtilisateurRepository utilisateurRepository;
    private final CoursRepository coursRepository;
    private final PublicationRepository publicationRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Load demo data if no publications exist or very few
        if (publicationRepository.count() < 3) {
            loadDemoData();
        }
    }

    private void loadDemoData() {
        // Create demo users
        Utilisateur admin = new Utilisateur();
        admin.setNom("Admin");
        admin.setPrenom("System");
        admin.setEmail("admin@ecole.com");
        admin.setMotDePasse(passwordEncoder.encode("admin123"));
        admin.setRole(Role.ADMIN);
        utilisateurRepository.save(admin);

        Utilisateur prof = new Utilisateur();
        prof.setNom("Dupont");
        prof.setPrenom("Marie");
        prof.setEmail("prof@ecole.com");
        prof.setMotDePasse(passwordEncoder.encode("prof123"));
        prof.setRole(Role.PROFESSEUR);
        utilisateurRepository.save(prof);

        Utilisateur etudiant = new Utilisateur();
        etudiant.setNom("Martin");
        etudiant.setPrenom("Jean");
        etudiant.setEmail("etudiant@ecole.com");
        etudiant.setMotDePasse(passwordEncoder.encode("etudiant123"));
        etudiant.setRole(Role.ETUDIANT);
        utilisateurRepository.save(etudiant);

        // Create demo course
        Cours cours = new Cours();
        cours.setTitre("Introduction à Spring Boot");
        cours.setDescription("Apprendre les bases du développement avec Spring Boot");
        cours.setProfesseur(prof);
        cours.setCodeAcces("SPRING2024");
        coursRepository.save(cours);

        // Create demo publications
        Publication pub1 = new Publication();
        pub1.setTitre("Bienvenue dans le cours!");
        pub1.setDescription("Bienvenue à tous dans ce cours d'introduction à Spring Boot. Nous allons explorer les concepts fondamentaux du développement d'applications web avec Spring.");
        pub1.setAuteur(prof);
        pub1.setCours(cours);
        pub1.setEstApprouve(true);
        publicationRepository.save(pub1);

        Publication pub2 = new Publication();
        pub2.setTitre("Ressources utiles");
        pub2.setDescription("Voici quelques ressources pour vous aider dans votre apprentissage:\n- Documentation officielle Spring: https://spring.io/projects/spring-boot\n- Tutoriels sur Baeldung: https://www.baeldung.com/spring-boot\n- Cours sur Udemy (recommandé)");
        pub2.setAuteur(prof);
        pub2.setCours(cours);
        pub2.setEstApprouve(true);
        publicationRepository.save(pub2);

        Publication pub3 = new Publication();
        pub3.setTitre("Premier TP - Hello World");
        pub3.setDescription("Pour votre premier TP, créez une application Spring Boot simple qui affiche 'Hello World' sur http://localhost:8080/hello. Utilisez @RestController et @GetMapping.");
        pub3.setAuteur(prof);
        pub3.setCours(cours);
        pub3.setEstApprouve(true);
        publicationRepository.save(pub3);

        System.out.println("Demo data loaded successfully!");
        System.out.println("Login credentials:");
        System.out.println("Admin: admin@ecole.com / admin123");
        System.out.println("Professor: prof@ecole.com / prof123");
        System.out.println("Student: etudiant@ecole.com / etudiant123");
    }
}