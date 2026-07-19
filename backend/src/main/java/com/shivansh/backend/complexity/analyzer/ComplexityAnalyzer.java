package com.shivansh.backend.complexity.analyzer;

import com.shivansh.backend.complexity.dto.ComplexityResponse;

public interface ComplexityAnalyzer {

    boolean supports(String programingLanguage);
    ComplexityResponse analyze(String code);

}
