package com.votreecole.projet_spring.service;

import org.springframework.stereotype.Service;

@Service
public class SupportService {
    public String upload(MultipartFile file) throws Exception {
        String path = "uploads/" + file.getOriginalFilename();
        file.transferTo(new File(path));
        return path;
    }
}
