package com.shivansh.backend.service;

import com.shivansh.backend.dto.response.QualityScoreResponse;

public interface QualityScoreService {
    QualityScoreResponse generateQualityScore(Long codeFile);
}
