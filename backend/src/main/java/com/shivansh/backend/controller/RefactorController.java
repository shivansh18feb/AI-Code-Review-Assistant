package com.shivansh.backend.controller;

import com.shivansh.backend.dto.response.RefactorResponse;
import com.shivansh.backend.service.RefactorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/refactor")
@RequiredArgsConstructor
public class RefactorController {

    private final RefactorService refactorService;

    @PostMapping("/{codeFileId}")
    public ResponseEntity<RefactorResponse> refactorCode(@PathVariable Long codeFileId) {
        return ResponseEntity.ok(
                refactorService.refactorCode(codeFileId)
        );
    }
}
