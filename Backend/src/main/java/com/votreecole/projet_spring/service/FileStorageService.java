package com.votreecole.projet_spring.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileStorageService {

    private final Path uploadRoot = Paths.get("uploads");

    public FileStorageService() {
        try {
            Files.createDirectories(uploadRoot.resolve("assignments"));
            Files.createDirectories(uploadRoot.resolve("materials"));
            Files.createDirectories(uploadRoot.resolve("posts"));
            Files.createDirectories(uploadRoot.resolve("submissions"));
        } catch (IOException e) {
            throw new RuntimeException("Unable to create upload directories", e);
        }
    }

    public String store(MultipartFile file, String folder) {
        try {
            if (file == null || file.isEmpty())
                return null;
            String extension = "";
            String original = file.getOriginalFilename();
            if (original != null && original.contains(".")) {
                extension = original.substring(original.lastIndexOf('.'));
            }
            String filename = UUID.randomUUID().toString() + extension;
            Path targetLocation = uploadRoot.resolve(folder).resolve(filename);
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);
            return "/files/" + folder + "/" + filename;
        } catch (IOException e) {
            throw new RuntimeException("Failed to store file", e);
        }
    }
}
