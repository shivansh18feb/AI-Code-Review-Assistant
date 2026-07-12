package com.shivansh.backend.service.impl;

import com.shivansh.backend.dto.response.QualityScoreResponse;
import com.shivansh.backend.entity.CodeFile;
import com.shivansh.backend.exception.CodeFileNotFoundException;
import com.shivansh.backend.repository.CodeFileRepository;
import com.shivansh.backend.service.OllamaService;
import com.shivansh.backend.service.QualityScoreService;
import com.shivansh.backend.util.QualityScoreParser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class QualityScoreServiceImpl implements QualityScoreService {

    private final CodeFileRepository codeFileRepository;
    private final OllamaService ollamaService;

    @Override
    public QualityScoreResponse generateQualityScore(Long codeFileId){
        CodeFile codeFile = codeFileRepository.findById(codeFileId)
                .orElseThrow(() -> new CodeFileNotFoundException("Code file not found with id!: " + codeFileId));

        String aiResponse = ollamaService.generateQualityScore(codeFile);

        return QualityScoreParser.parse(aiResponse);
    }
}
