package com.shivansh.backend.service;

import com.shivansh.backend.entity.CodeFile;

public interface OllamaService {
    String generateReview(CodeFile codeFile);
    boolean isAvailable();
}
