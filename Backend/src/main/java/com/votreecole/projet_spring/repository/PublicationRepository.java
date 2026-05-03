package com.votreecole.projet_spring.repository;

import com.votreecole.projet_spring.model.Publication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface PublicationRepository extends JpaRepository<Publication, UUID> {
    List<Publication> findByAuteurId(UUID auteurId);

    List<Publication> findByCoursId(UUID coursId);

    List<Publication> findByEstApprouve(boolean estApprouve);

    List<Publication> findAllByOrderByPublieLeDesc();

    @Query("SELECT p.id, p.titre, p.description, p.fichierUrl, p.type, p.estApprouve, p.publieLe, p.auteur.id, p.auteur.nom, p.cours.id, p.cours.titre, COUNT(pl), COUNT(c) "
            + "FROM Publication p LEFT JOIN p.likes pl LEFT JOIN p.commentaires c "
            + "GROUP BY p.id, p.titre, p.description, p.fichierUrl, p.type, p.estApprouve, p.publieLe, p.auteur.id, p.auteur.nom, p.cours.id, p.cours.titre "
            + "ORDER BY p.publieLe DESC")
    List<Object[]> findAllPublicationsWithLikesCount();
}