package com.shivansh.backend.util;

import java.util.ArrayList;
import java.util.List;

public class RefactorResponseParser {

    private RefactorResponseParser() {
    }

    public static String extractRefactoredCode(String response) {
        String start = "# REFACTORED CODE";
        String end = "# CHANGES MADE";
        int startIndex = response.indexOf(start);
        int endIndex = response.indexOf(end);
        if (startIndex == -1 || endIndex == -1) {
            return response;
        }
        String code = response.substring(startIndex + start.length(), endIndex);
        code = code.replace("```java", "")
                .replace("```", "")
                .trim();

        if (code.endsWith("---")) {
            code = code.substring(0, code.length() - 3).trim();
        }
        return code;
    }

    public static List<String> extractChanges(String response) {
        return extractList(
                response,
                "# CHANGES MADE",
                "# BEST PRACTICES APPLIED"
        );
    }

    public static List<String> extractBestPractices(String response) {
        return extractList(
                response,
                "# BEST PRACTICES APPLIED",
                null
        );
    }

    private static List<String> extractList(
            String response,
            String start,
            String end) {

        int startIndex = response.indexOf(start);

        if (startIndex == -1) {
            return List.of();
        }

        int endIndex = end == null
                ? response.length()
                : response.indexOf(end);

        if (endIndex == -1) {
            endIndex = response.length();
        }

        String section = response.substring(
                startIndex + start.length(),
                endIndex
        );

        String[] lines = section.split("\n");

        List<String> result = new ArrayList<>();

        for (String line : lines) {

            line = line.trim();

            if (!line.startsWith("-")) {
                continue;
            }

            String item = line.substring(1)
                    .replace("**", "")
                    .replace("`", "")
                    .trim();

            // Ignore Markdown separators
            if (item.isBlank()) {
                continue;
            }

            if (item.matches("-+")) {
                continue;
            }

            result.add(item);
        }

        return result;
    }
}