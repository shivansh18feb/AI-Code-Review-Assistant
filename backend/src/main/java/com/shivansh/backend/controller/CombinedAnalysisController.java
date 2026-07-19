package com.shivansh.backend.controller;

import com.shivansh.backend.dto.response.CombinedAnalysisResponse;
import com.shivansh.backend.service.CombinedAnalysisService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST controller for the Combined Analysis API.
 *
 * <p>Endpoint: {@code GET /api/analysis/{codeFileId}}</p>
 *
 * <p>Returns a single JSON response containing the results of every
 * analysis stage (Checkstyle, PMD, SpotBugs, Complexity, AI Review,
 * Quality Score) for the requested code file. Each stage is attempted
 * independently — if a stage fails, its error message is included in the
 * response and the remaining stages continue to execute.</p>
 */
@RestController
@RequestMapping("/api/analysis")
@RequiredArgsConstructor
public class CombinedAnalysisController {

    private final CombinedAnalysisService combinedAnalysisService;

    /**
     * Run all analysis stages for the given code file and return the
     * aggregated results.
     *
     * @param codeFileId ID of the code file to analyse
     * @return 200 OK with {@link CombinedAnalysisResponse},
     *         or 404 if the code file does not exist
     */
    @GetMapping("/{codeFileId}")
    public ResponseEntity<CombinedAnalysisResponse> analyzeCodeFile(
            @PathVariable Long codeFileId) {

        CombinedAnalysisResponse response =
                combinedAnalysisService.analyze(codeFileId);

        return ResponseEntity.ok(response);
    }
}
