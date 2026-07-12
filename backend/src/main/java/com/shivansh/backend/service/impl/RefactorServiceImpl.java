package com.shivansh.backend.service.impl;

import com.shivansh.backend.dto.response.RefactorResponse;
import com.shivansh.backend.entity.CodeFile;
import com.shivansh.backend.exception.CodeFileNotFoundException;
import com.shivansh.backend.repository.CodeFileRepository;
import com.shivansh.backend.service.OllamaService;
import com.shivansh.backend.service.RefactorService;
import com.shivansh.backend.util.RefactorResponseParser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RefactorServiceImpl implements RefactorService {

    private final CodeFileRepository codeFileRepository;
    private final OllamaService ollamaService;

    @Override
    public RefactorResponse refactorCode(Long codeFileId) {
        CodeFile codeFile = codeFileRepository.findById(codeFileId)
                .orElseThrow(() -> new CodeFileNotFoundException("Code file not found with id: " + codeFileId));

        String result = ollamaService.generateRefactoring(codeFile);

        return RefactorResponse.builder()
                .originalCode(codeFile.getContent())
                .refactoredCode(
                        RefactorResponseParser.extractRefactoredCode(result)
                )
                .summary("AI refactoring completed successfully.")
                .changesMade(
                        RefactorResponseParser.extractChanges(result)
                )
                .bestPractices(
                        RefactorResponseParser.extractBestPractices(result)
                )
                .build();
    }
}
