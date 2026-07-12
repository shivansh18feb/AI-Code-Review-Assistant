package com.shivansh.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QualityScoreResponse {
    private int readability;
    private int maintainability;
    private int performance;
    private int security;
    private int bestPractices;
    private int totalScore;
    private String verdict;
}
