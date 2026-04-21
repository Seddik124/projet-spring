package entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

@Entity
public class Vote {
    @Id
    @GeneratedValue
    private Long id;

    private boolean liked;

    private Long userId;
}
