package entity;

import com.votreecole.projet_spring.model.Devoir;
import com.votreecole.projet_spring.repository.DevoirRepository;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

public class DevoirService {
    @Autowired
    private DevoirRepository repo;

    public Devoir save (Devoir d){
        return repo.save(d);
    }
    public List<Devoir> getAll() {
        return repo.findAll();
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
