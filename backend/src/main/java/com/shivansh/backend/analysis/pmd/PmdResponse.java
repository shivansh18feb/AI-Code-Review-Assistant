package com.shivansh.backend.analysis.pmd;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PmdResponse {
    private List<PmdIssue> issues;
}
