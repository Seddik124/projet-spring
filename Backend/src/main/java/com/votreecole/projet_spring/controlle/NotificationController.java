package com.votreecole.projet_spring.controlle;

import com.votreecole.projet_spring.model.Notification;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping
    public ResponseEntity<List<Notification>> getNotifications(@AuthenticationPrincipal Utilisateur utilisateur) {
        return ResponseEntity.ok(notificationService.getMesNotifications(utilisateur));
    }

    @GetMapping("/unread-count")
    public ResponseEntity<Long> getUnreadCount(@AuthenticationPrincipal Utilisateur utilisateur) {
        long count = notificationService.getNombreNonLues(utilisateur);
        return ResponseEntity.ok(count);
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<Void> markAsRead(@PathVariable UUID id, @AuthenticationPrincipal Utilisateur utilisateur) {
        notificationService.marquerCommeLue(id);
        return ResponseEntity.ok().build();
    }
}
