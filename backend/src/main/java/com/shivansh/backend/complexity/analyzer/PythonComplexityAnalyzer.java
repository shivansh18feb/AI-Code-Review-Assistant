package com.shivansh.backend.complexity.analyzer;

import com.shivansh.backend.complexity.dto.ComplexityResponse;
import org.springframework.stereotype.Component;

@Component
public class PythonComplexityAnalyzer implements ComplexityAnalyzer {

    @Override
    public boolean supports(String programmingLanguage){
        return programmingLanguage != null && programmingLanguage.equalsIgnoreCase("PYTHON");
    }

    @Override
    public ComplexityResponse analyze(String code) {
        return new ComplexityResponse();
    }
}
