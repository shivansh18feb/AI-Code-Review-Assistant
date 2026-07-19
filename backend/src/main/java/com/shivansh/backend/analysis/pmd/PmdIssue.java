package com.shivansh.backend.analysis.pmd;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PmdIssue {
    private int line;
    private String rule;
    private int priority;
    private String description;
}
