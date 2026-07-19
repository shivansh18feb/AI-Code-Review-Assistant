package com.shivansh.backend.analysis.checkstyle;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CheckstyleResponse {
    private int totalIssues;
    private List<CheckstyleIssue> issues;
}
