package com.shivansh.backend.complexity.service;

import com.shivansh.backend.complexity.analyzer.ComplexityAnalyzer;
import com.shivansh.backend.complexity.dto.ComplexityResponse;
import com.shivansh.backend.entity.CodeFile;
import com.shivansh.backend.repository.CodeFileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ComplexityServiceImpl implements ComplexityService {

    private final CodeFileRepository codeFileRepository;
    private final List<ComplexityAnalyzer> analyzers;

    @Override
    public ComplexityResponse analyze(Long codeFileId) {
        CodeFile codeFile = codeFileRepository.findById(codeFileId)
                .orElseThrow(() -> new RuntimeException("CodeFile Not Found"));
        String programmingLanguage = codeFile.getProgrammingLanguage();
        String code =  codeFile.getContent();
        ComplexityAnalyzer analyzer = analyzers.stream()
                .filter(a -> a.supports(programmingLanguage))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("No analyzer found for language: " + programmingLanguage));
        return analyzer.analyze(code);
    }
}
