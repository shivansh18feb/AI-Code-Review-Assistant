package com.shivansh.backend.service;

import com.shivansh.backend.dto.response.DocumentationResponse;

public interface DocumentationService {
    DocumentationResponse generateDocumentation(Long codeFileId);
}
