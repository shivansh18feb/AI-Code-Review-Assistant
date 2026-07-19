package com.shivansh.backend.complexity.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ComplexityResponse {

    private int linesOfCode;
    private int numberOfClasses;
    private int numberOfMethods;
    private double averageMethodLength;
    private int cyclomaticComplexity;
    private double maintainabilityIndex;

}
