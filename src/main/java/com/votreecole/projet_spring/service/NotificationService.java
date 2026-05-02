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

    public void marquerCommeLue(UUID id) {
        notificationRepository.findById(id).ifPresent(n -> {
            n.setEstLu(true);
            notificationRepository.save(n);
        });
    }
}