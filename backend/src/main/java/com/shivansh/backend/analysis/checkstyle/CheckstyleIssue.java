package com.shivansh.backend.analysis.checkstyle;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CheckstyleIssue {

    private int line;
    private int column;
    private String severity;
    private String message;
}
