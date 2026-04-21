package entity;

import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

public class Support {
    @Id
    @GeneratedValue
    private Long id;

    private String nom;
    private String type;
    private String url;
}
