package com.shivansh.backend.controller;

import com.shivansh.backend.dto.response.UnitTestResponse;
import com.shivansh.backend.service.UnitTestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/unit-tests")
@RequiredArgsConstructor
public class UnitTestController {
    private final UnitTestService unitTestService;

    @PostMapping("/generate/{codeFileId}")
    public ResponseEntity<UnitTestResponse> generateUnitTest(@PathVariable Long codeFileId) {
        UnitTestResponse response = unitTestService.generateUnitTests(codeFileId);
        return ResponseEntity.ok(response);
    }
}
