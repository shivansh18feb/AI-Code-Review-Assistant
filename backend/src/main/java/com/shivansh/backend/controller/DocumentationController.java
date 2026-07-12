package com.shivansh.backend.controller;

import com.shivansh.backend.dto.response.DocumentationResponse;
import com.shivansh.backend.service.DocumentationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/documentation")
@RequiredArgsConstructor
public class DocumentationController {
    private final DocumentationService documentationService;
    @PostMapping("/generate/{codeFileId}")
    public ResponseEntity<DocumentationResponse> generateDocumentation(@PathVariable Long codeFileId) {
        DocumentationResponse response = documentationService.generateDocumentation(codeFileId);
        return ResponseEntity.ok(response);
    }
}
