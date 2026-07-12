package com.shivansh.backend.controller;

import com.shivansh.backend.dto.response.QualityScoreResponse;
import com.shivansh.backend.service.QualityScoreService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/quality-score")
@RequiredArgsConstructor
public class QualityScoreController {
    private final QualityScoreService qualityScoreServie;

    @PostMapping("/{codeFileId}")
    public ResponseEntity<QualityScoreResponse> generateQualityScore(@PathVariable Long codeFileId) {
        return ResponseEntity.ok(qualityScoreServie.generateQualityScore(codeFileId));
    }
}
