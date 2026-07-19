package com.shivansh.backend.service.impl;

import com.shivansh.backend.analysis.checkstyle.CheckstyleResponse;
import com.shivansh.backend.analysis.checkstyle.CheckstyleService;
import com.shivansh.backend.analysis.pmd.PmdResponse;
import com.shivansh.backend.analysis.pmd.PmdService;
import com.shivansh.backend.analysis.spotbugs.SpotBugsResponse;
import com.shivansh.backend.analysis.spotbugs.SpotBugsService;
import com.shivansh.backend.complexity.dto.ComplexityResponse;
import com.shivansh.backend.complexity.service.ComplexityService;
import com.shivansh.backend.dto.response.CombinedAnalysisResponse;
import com.shivansh.backend.dto.response.QualityScoreResponse;
import com.shivansh.backend.entity.CodeFile;
import com.shivansh.backend.exception.CodeFileNotFoundException;
import com.shivansh.backend.repository.CodeFileRepository;
import com.shivansh.backend.service.CombinedAnalysisService;
import com.shivansh.backend.service.OllamaService;
import com.shivansh.backend.util.QualityScoreParser;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

/**
 * Orchestrates every analysis stage for a single code file and assembles
 * all results into one {@link CombinedAnalysisResponse}.
 *
 * <p>Each stage is wrapped in its own try/catch so that a failure in one
 * tool (e.g. SpotBugs) never prevents the remaining tools from running.
 * Errors are stored in the corresponding {@code *Error} field of the
 * response; successful results are stored in the corresponding result field.</p>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class CombinedAnalysisServiceImpl implements CombinedAnalysisService {

    private final CodeFileRepository codeFileRepository;

    // Static analysis
    private final CheckstyleService checkstyleService;
    private final PmdService pmdService;
    private final SpotBugsService spotBugsService;

    // AI-powered analysis
    private final OllamaService ollamaService;

    // Complexity
    private final ComplexityService complexityService;

    @Override
    public CombinedAnalysisResponse analyze(Long codeFileId) {

        // Resolve code file first — throw immediately if it doesn't exist
        CodeFile codeFile = codeFileRepository.findById(codeFileId)
                .orElseThrow(() -> new CodeFileNotFoundException(
                        "Code file not found with id: " + codeFileId));

        CombinedAnalysisResponse.CombinedAnalysisResponseBuilder builder =
                CombinedAnalysisResponse.builder()
                        .codeFileId(codeFileId)
                        .fileName(codeFile.getFileName())
                        .programmingLanguage(codeFile.getProgrammingLanguage())
                        .analyzedAt(LocalDateTime.now());

        // ── Stage 1: Checkstyle ──────────────────────────────────────────────
        log.info("[Combined] Running Checkstyle for file {}", codeFileId);
        try {
            CheckstyleResponse checkstyle = checkstyleService.analyze(codeFileId);
            builder.checkstyle(checkstyle);
            log.info("[Combined] Checkstyle done — {} issues", checkstyle.getTotalIssues());
        } catch (Exception ex) {
            log.warn("[Combined] Checkstyle failed for file {}: {}", codeFileId, ex.getMessage());
            builder.checkstyleError(ex.getMessage());
        }

        // ── Stage 2: PMD ─────────────────────────────────────────────────────
        log.info("[Combined] Running PMD for file {}", codeFileId);
        try {
            PmdResponse pmd = pmdService.analyze(codeFileId);
            builder.pmd(pmd);
            log.info("[Combined] PMD done — {} issues", pmd.getIssues().size());
        } catch (Exception ex) {
            log.warn("[Combined] PMD failed for file {}: {}", codeFileId, ex.getMessage());
            builder.pmdError(ex.getMessage());
        }

        // ── Stage 3: SpotBugs ────────────────────────────────────────────────
        log.info("[Combined] Running SpotBugs for file {}", codeFileId);
        try {
            SpotBugsResponse spotBugs = spotBugsService.analyze(codeFileId);
            builder.spotBugs(spotBugs);
            log.info("[Combined] SpotBugs done — {} issues", spotBugs.getIssues().size());
        } catch (Exception ex) {
            log.warn("[Combined] SpotBugs failed for file {}: {}", codeFileId, ex.getMessage());
            builder.spotBugsError(ex.getMessage());
        }

        // ── Stage 4: Complexity ──────────────────────────────────────────────
        log.info("[Combined] Running Complexity analysis for file {}", codeFileId);
        try {
            ComplexityResponse complexity = complexityService.analyze(codeFileId);
            builder.complexity(complexity);
            log.info("[Combined] Complexity done — {} LOC, cyclomatic complexity {}",
                    complexity.getLinesOfCode(), complexity.getCyclomaticComplexity());
        } catch (Exception ex) {
            log.warn("[Combined] Complexity analysis failed for file {}: {}", codeFileId, ex.getMessage());
            builder.complexityError(ex.getMessage());
        }

        // ── Stage 5: AI Review ────────────────────────────────────────────────
        log.info("[Combined] Requesting AI review for file {}", codeFileId);
        try {
            String aiReview = ollamaService.generateReview(codeFile);
            builder.aiReview(aiReview);
            log.info("[Combined] AI review done for file {}", codeFileId);
        } catch (Exception ex) {
            log.warn("[Combined] AI review failed for file {}: {}", codeFileId, ex.getMessage());
            builder.aiReviewError(ex.getMessage());
        }

        // ── Stage 6: Quality Score ────────────────────────────────────────────
        log.info("[Combined] Requesting Quality Score for file {}", codeFileId);
        try {
            String rawScore = ollamaService.generateQualityScore(codeFile);
            QualityScoreResponse qualityScore = QualityScoreParser.parse(rawScore);
            builder.qualityScore(qualityScore);
            log.info("[Combined] Quality score done — total {}/100", qualityScore.getTotalScore());
        } catch (Exception ex) {
            log.warn("[Combined] Quality score failed for file {}: {}", codeFileId, ex.getMessage());
            builder.qualityScoreError(ex.getMessage());
        }

        log.info("[Combined] All stages completed for file {}", codeFileId);
        return builder.build();
    }
}
