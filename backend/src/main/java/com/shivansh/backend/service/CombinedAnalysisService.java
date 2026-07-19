package com.shivansh.backend.service;

import com.shivansh.backend.dto.response.CombinedAnalysisResponse;

public interface CombinedAnalysisService {

    /**
     * Runs all analysis stages for the given code file and returns
     * the aggregated results in a single response.
     *
     * @param codeFileId ID of the code file to analyse
     * @return {@link CombinedAnalysisResponse} containing static analysis,
     *         AI review, quality score and complexity metrics
     */
    CombinedAnalysisResponse analyze(Long codeFileId);
}
