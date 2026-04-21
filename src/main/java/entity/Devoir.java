package entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

import java.time.LocalDate;
import java.util.Date;

@Entity
public class Devoir {
    @Id @GeneratedValue
    private Long id;

    private String titre;
    private String description;
    private Date dateLimite;
}
