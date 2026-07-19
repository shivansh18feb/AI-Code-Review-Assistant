package com.shivansh.backend.complexity.analyzer;

import com.shivansh.backend.complexity.dto.ComplexityResponse;
import org.springframework.stereotype.Component;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Component
public class JavaComplexityAnalyzer implements ComplexityAnalyzer {

    @Override
    public boolean supports(String programmingLanguage){

        return programmingLanguage != null && programmingLanguage.equalsIgnoreCase("JAVA");

    }

    @Override
    public ComplexityResponse analyze(String code) {

        int linesOfCode = calculateLinesOfCode(code);
        int numberOfClasses = countClasses(code);
        int numberOfMethods = countMethods(code);
        double averageMethodLength = calculateAverageMethodLength(code);
        int cyclomaticComplexity = calculateCyclomaticComplexity(code);
        double maintainabilityIndex =
                calculateMaintainabilityIndex(linesOfCode, cyclomaticComplexity);

        return ComplexityResponse.builder()
                .linesOfCode(linesOfCode)
                .numberOfClasses(numberOfClasses)
                .numberOfMethods(numberOfMethods)
                .averageMethodLength(averageMethodLength)
                .cyclomaticComplexity(cyclomaticComplexity)
                .maintainabilityIndex(maintainabilityIndex)
                .build();
    }

    private int calculateLinesOfCode(String code) {

        if (code == null || code.isBlank()) {
            return 0;
        }

        String[] lines = code.split("\\R");

        int count = 0;
        boolean insideBlockComment = false;

        for (String line : lines) {

            String trimmed = line.trim();

            if (trimmed.isEmpty()) {
                continue;
            }

            if (insideBlockComment) {

                if (trimmed.contains("*/")) {
                    insideBlockComment = false;
                }

                continue;
            }

            if (trimmed.startsWith("/*")) {

                if (!trimmed.contains("*/")) {
                    insideBlockComment = true;
                }

                continue;
            }

            if (trimmed.startsWith("//")) {
                continue;
            }

            count++;
        }

        return count;
    }

    private int countClasses(String code) {

        if (code == null || code.isBlank()) {
            return 0;
        }

        Pattern pattern = Pattern.compile(
                "\\b(class|interface|enum|record)\\s+[A-Za-z_][A-Za-z0-9_]*"
        );

        Matcher matcher = pattern.matcher(code);

        int count = 0;

        while (matcher.find()) {
            count++;
        }

        return count;
    }

    private int countMethods(String code) {

        if (code == null || code.isBlank()) {
            return 0;
        }

        Pattern pattern = Pattern.compile(
                "\\b(public|private|protected)?\\s*" +
                        "(static\\s+)?" +
                        "(final\\s+)?" +
                        "(synchronized\\s+)?" +
                        "(abstract\\s+)?" +
                        "[\\w<>\\[\\]]+\\s+" +
                        "[A-Za-z_][A-Za-z0-9_]*\\s*" +
                        "\\([^;{}]*\\)\\s*\\{"
        );

        Matcher matcher = pattern.matcher(code);

        int count = 0;

        while (matcher.find()) {
            count++;
        }

        return count;
    }

    private double calculateAverageMethodLength(String code) {

        if (code == null || code.isBlank()) {
            return 0;
        }

        String[] lines = code.split("\\R");

        boolean insideMethod = false;
        int braceCount = 0;

        int totalMethodLines = 0;
        int methodCount = 0;
        int currentMethodLines = 0;

        Pattern methodPattern = Pattern.compile(
                "\\b(public|private|protected)?\\s*" +
                        "(static\\s+)?" +
                        "(final\\s+)?" +
                        "(synchronized\\s+)?" +
                        "(abstract\\s+)?" +
                        "[\\w<>\\[\\]]+\\s+" +
                        "[A-Za-z_][A-Za-z0-9_]*\\s*" +
                        "\\([^;{}]*\\)\\s*\\{"
        );

        for (String line : lines) {

            String trimmed = line.trim();

            if (!insideMethod) {

                Matcher matcher = methodPattern.matcher(trimmed);

                if (matcher.find()) {
                    insideMethod = true;
                    methodCount++;
                    currentMethodLines = 1;
                    braceCount = 1;
                }

            } else {

                currentMethodLines++;

                for (char ch : trimmed.toCharArray()) {

                    if (ch == '{') {
                        braceCount++;
                    }

                    if (ch == '}') {
                        braceCount--;
                    }

                }

                if (braceCount == 0) {
                    totalMethodLines += currentMethodLines;
                    insideMethod = false;
                }
            }
        }

        if (methodCount == 0) {
            return 0;
        }

        return (double) totalMethodLines / methodCount;
    }

    private int calculateCyclomaticComplexity(String code) {

        if (code == null || code.isBlank()) {
            return 0;
        }

        int complexity = 1;

        String[] keywords = {
                "if",
                "else if",
                "for",
                "while",
                "do",
                "case",
                "catch",
                "switch"
        };

        for (String keyword : keywords) {

            Pattern pattern = Pattern.compile("\\b" + Pattern.quote(keyword) + "\\b");
            Matcher matcher = pattern.matcher(code);

            while (matcher.find()) {
                complexity++;
            }
        }

        complexity += countOccurrences(code, "&&");
        complexity += countOccurrences(code, "||");
        complexity += countOccurrences(code, "?");

        return complexity;
    }

    private int countOccurrences(String text, String token) {

        int count = 0;
        int index = 0;

        while ((index = text.indexOf(token, index)) != -1) {
            count++;
            index += token.length();
        }

        return count;
    }

    private double calculateMaintainabilityIndex(int loc, int complexity) {

        if (loc <= 0) {
            return 100;
        }

        double mi = 171
                - (5.2 * Math.log(loc))
                - (0.23 * complexity);

        mi = Math.max(0, Math.min(100, mi));

        return Math.round(mi * 100.0) / 100.0;
    }
}
