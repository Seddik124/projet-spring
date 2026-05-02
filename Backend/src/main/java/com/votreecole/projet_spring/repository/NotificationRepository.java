package com.votreecole.projet_spring.repository;

import com.votreecole.projet_spring.model.Notification;
import com.votreecole.projet_spring.model.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, UUID> {
    List<Notification> findByDestinataire(Utilisateur destinataire);
    List<Notification> findByDestinataireAndEstLuFalse(Utilisateur destinataire);
    long countByDestinataireAndEstLuFalse(Utilisateur destinataire);
}