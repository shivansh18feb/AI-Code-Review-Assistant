package com.shivansh.backend.util;

import com.shivansh.backend.dto.response.QualityScoreResponse;

public class QualityScoreParser {

    private QualityScoreParser() {}

    public static QualityScoreResponse parse(String response) {

        QualityScoreResponse score = new QualityScoreResponse();

        String[] lines = response.split("\\R");

        for (String line : lines) {

            line = line.trim();

            if (line.startsWith("READABILITY=")) {
                score.setReadability(parseInt(line));
            }

            else if (line.startsWith("MAINTAINABILITY=")) {
                score.setMaintainability(parseInt(line));
            }

            else if (line.startsWith("PERFORMANCE=")) {
                score.setPerformance(parseInt(line));
            }

            else if (line.startsWith("SECURITY=")) {
                score.setSecurity(parseInt(line));
            }

            else if (line.startsWith("BEST_PRACTICES=")) {
                score.setBestPractices(parseInt(line));
            }

            else if (line.startsWith("TOTAL=")) {
                score.setTotalScore(parseInt(line));
            }

            else if (line.startsWith("VERDICT=")) {
                score.setVerdict(line.substring(line.indexOf("=") + 1).trim());
            }

        }

        return score;
    }

    private static int parseInt(String line) {

        try {

            return Integer.parseInt(
                    line.substring(line.indexOf("=") + 1).trim()
            );

        } catch (Exception e) {

            return 0;

        }

    }

}