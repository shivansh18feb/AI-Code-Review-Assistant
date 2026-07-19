package com.shivansh.backend.analysis.spotbugs;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SpotBugsIssue {

    private String type;
    private String category;
    private String priority;
    private int line;
    private String message;

}