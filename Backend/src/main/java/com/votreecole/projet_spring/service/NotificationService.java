package com.votreecole.projet_spring.service;

import com.votreecole.projet_spring.model.Notification;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public List<Notification> getMesNotifications(Utilisateur utilisateur) {
        return notificationRepository.findByDestinataire(utilisateur);
    }

    public long getNombreNonLues(Utilisateur utilisateur) {
        return notificationRepository.countByDestinataireAndEstLuFalse(utilisateur);
    }

    public Notification creerNotification(Utilisateur destinataire, String message, String type, String lienUrl) {
        Notification notification = new Notification();
        notification.setDestinataire(destinataire);
        notification.setMessage(message);
        notification.setType(type);
        notification.setLienUrl(lienUrl);
        notification.setEstLu(false);
        return notificationRepository.save(notification);
    }

    public void marquerCommeLue(UUID id) {
        notificationRepository.findById(id).ifPresent(n -> {
            n.setEstLu(true);
            notificationRepository.save(n);
        });
    }
}