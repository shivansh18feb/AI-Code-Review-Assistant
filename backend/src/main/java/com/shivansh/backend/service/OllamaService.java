package com.shivansh.backend.service;

import com.shivansh.backend.entity.CodeFile;

public interface OllamaService {
    String generateReview(CodeFile codeFile);
    String generateRefactoring(CodeFile codeFile);
    String generateQualityScore(CodeFile codeFile);
    String generateUnitTests(String programmingLanguage, String code);
    String generateDocumentation(String programmingLanguage, String code);
    boolean isAvailable();
}
