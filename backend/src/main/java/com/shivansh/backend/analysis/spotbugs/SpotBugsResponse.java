package com.shivansh.backend.analysis.spotbugs;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SpotBugsResponse {

    private List<SpotBugsIssue> issues;

}