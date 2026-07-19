package com.shivansh.backend.complexity.service;

import com.shivansh.backend.complexity.dto.ComplexityResponse;

public interface ComplexityService {
    ComplexityResponse analyze(Long codeFileId);
}
