package com.shivansh.backend.service.impl;

import com.shivansh.backend.dto.response.DocumentationResponse;
import com.shivansh.backend.entity.CodeFile;
import com.shivansh.backend.exception.CodeFileNotFoundException;
import com.shivansh.backend.repository.CodeFileRepository;
import com.shivansh.backend.service.DocumentationService;
import com.shivansh.backend.service.OllamaService;
import com.shivansh.backend.util.DocumentationParser;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class DocumentationServiceImpl implements DocumentationService {

    private final CodeFileRepository codeFileRepository;
    private final OllamaService ollamaService;
    private final DocumentationParser documentationParser;

    @Override
    public DocumentationResponse generateDocumentation(Long codeFileId){
        CodeFile codeFile = codeFileRepository.findById(codeFileId)
                .orElseThrow(() -> new CodeFileNotFoundException("Code file not found with id: " + codeFileId));
        log.info("Generating documentation for code file {}", codeFile);
        String documentation = ollamaService.generateDocumentation(
                codeFile.getProgrammingLanguage(),
                codeFile.getContent()
        );
        documentation = documentationParser.parse(documentation);
        return  DocumentationResponse.builder()
                .programmingLanguage(codeFile.getProgrammingLanguage())
                .documentation(documentation)
                .build();
    }
}
