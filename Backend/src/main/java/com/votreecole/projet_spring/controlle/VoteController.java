package com.votreecole.projet_spring.controlle;

import com.votreecole.projet_spring.model.TypeVote;
import com.votreecole.projet_spring.model.Vote;
import com.votreecole.projet_spring.model.Utilisateur;
import com.votreecole.projet_spring.service.VoteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/votes")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class VoteController {

    private final VoteService voteService;

    // Voter sur une publication
    @PostMapping("/publication/{publicationId}")
    public ResponseEntity<Vote> votePublication(
            @PathVariable UUID publicationId,
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        TypeVote typeVote = TypeVote.valueOf(body.get("typeVote").toUpperCase());

        Vote vote = voteService.votePublication(utilisateur.getId(), publicationId, typeVote);
        return ResponseEntity.ok(vote);
    }

    // Retirer un vote
    @DeleteMapping("/publication/{publicationId}")
    public ResponseEntity<Void> removeVote(
            @PathVariable UUID publicationId,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        voteService.removeVote(utilisateur.getId(), publicationId);
        return ResponseEntity.noContent().build();
    }

    // Compter les likes d'une publication
    @GetMapping("/publication/{publicationId}/likes")
    public ResponseEntity<Long> getLikeCount(@PathVariable UUID publicationId) {
        return ResponseEntity.ok(voteService.getLikeCount(publicationId));
    }

    // Compter les dislikes d'une publication
    @GetMapping("/publication/{publicationId}/dislikes")
    public ResponseEntity<Long> getDislikeCount(@PathVariable UUID publicationId) {
        return ResponseEntity.ok(voteService.getDislikeCount(publicationId));
    }

    // Obtenir le vote d'un utilisateur sur une publication
    @GetMapping("/publication/{publicationId}/my-vote")
    public ResponseEntity<Optional<TypeVote>> getUserVote(
            @PathVariable UUID publicationId,
            @AuthenticationPrincipal Utilisateur utilisateur) {

        Optional<TypeVote> vote = voteService.getUserVote(utilisateur.getId(), publicationId);
        return ResponseEntity.ok(vote);
    }
}
