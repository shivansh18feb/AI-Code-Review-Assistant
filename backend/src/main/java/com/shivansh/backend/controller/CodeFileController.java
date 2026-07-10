package com.shivansh.backend.controller;

import com.shivansh.backend.dto.request.CodeFileRequest;
import com.shivansh.backend.dto.response.CodeFileResponse;
import com.shivansh.backend.service.CodeFileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class CodeFileController {
    private final CodeFileService codeFileService;

    @PostMapping("/projects/{projectId}/files")
    public ResponseEntity<CodeFileResponse> uploadCode(@PathVariable Long projectId, @Valid @RequestBody CodeFileRequest request) {

        CodeFileResponse response = codeFileService.uploadCode(projectId, request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/projects/{projectId}/files")
    public ResponseEntity<List<CodeFileResponse>> getFiles(@PathVariable Long projectId) {
        return ResponseEntity.ok(codeFileService.getFilesByProject(projectId));
    }

    @DeleteMapping("/files/{fileId}")
    public ResponseEntity<String> deleteFile(@PathVariable Long fileId) {
        codeFileService.deleteCodeFile(fileId);
        return ResponseEntity.ok("Code file deleted successfully");
    }
}
