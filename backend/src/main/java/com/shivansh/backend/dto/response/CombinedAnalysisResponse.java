package com.shivansh.backend.dto.response;

import com.shivansh.backend.analysis.checkstyle.CheckstyleResponse;
import com.shivansh.backend.analysis.pmd.PmdResponse;
import com.shivansh.backend.analysis.spotbugs.SpotBugsResponse;
import com.shivansh.backend.complexity.dto.ComplexityResponse;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * Aggregated response containing every analysis result for a single code file.
 * Returned by GET /api/analysis/{codeFileId}.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CombinedAnalysisResponse {

    // ── Code file metadata ──────────────────────────────────────────────────
    private Long codeFileId;
    private String fileName;
    private String programmingLanguage;
    private LocalDateTime analyzedAt;

    // ── Static analysis ─────────────────────────────────────────────────────
    private CheckstyleResponse checkstyle;
    private PmdResponse pmd;
    private SpotBugsResponse spotBugs;

    // ── AI-powered results ──────────────────────────────────────────────────
    private String aiReview;
    private QualityScoreResponse qualityScore;

    // ── Complexity ──────────────────────────────────────────────────────────
    private ComplexityResponse complexity;

    // ── Per-section error messages (null means the section succeeded) ────────
    private String checkstyleError;
    private String pmdError;
    private String spotBugsError;
    private String aiReviewError;
    private String qualityScoreError;
    private String complexityError;
}
