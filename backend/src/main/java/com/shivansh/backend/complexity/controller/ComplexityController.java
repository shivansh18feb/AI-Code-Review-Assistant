package com.shivansh.backend.complexity.controller;

import com.shivansh.backend.complexity.dto.ComplexityResponse;
import com.shivansh.backend.complexity.service.ComplexityService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/complexity")
@RequiredArgsConstructor
public class ComplexityController {

    private final ComplexityService complexityService;

    @GetMapping("/{codeFileId}")
    public ComplexityResponse analyze(@PathVariable Long codeFileId) {
        return complexityService.analyze(codeFileId);
    }
}
