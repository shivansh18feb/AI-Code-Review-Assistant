package com.shivansh.backend.service.impl;

import com.shivansh.backend.dto.response.UnitTestResponse;
import com.shivansh.backend.entity.CodeFile;
import com.shivansh.backend.exception.CodeFileNotFoundException;
import com.shivansh.backend.repository.CodeFileRepository;
import com.shivansh.backend.service.OllamaService;
import com.shivansh.backend.service.UnitTestService;
import com.shivansh.backend.util.UnitTestParser;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class UnitTestServiceImpl implements UnitTestService {

    private final CodeFileRepository  codeFileRepository;
    private final OllamaService ollamaService;
    private final UnitTestParser unitTestParser;

    @Override
    public UnitTestResponse generateUnitTests(Long codeFileId){
        CodeFile codeFile = codeFileRepository.findById(codeFileId)
                .orElseThrow(() -> new CodeFileNotFoundException("Code file not found with id: " + codeFileId));

        log.info("Generating unit tests for code file {}", codeFileId);

        String generatedTests = ollamaService.generateUnitTests(
                codeFile.getProgrammingLanguage(),
                codeFile.getContent()
        );
        generatedTests = unitTestParser.parse(generatedTests);
        return UnitTestResponse.builder()
                .programmingLanguage(codeFile.getProgrammingLanguage())
                .unitTests(generatedTests)
                .build();
    }
}
