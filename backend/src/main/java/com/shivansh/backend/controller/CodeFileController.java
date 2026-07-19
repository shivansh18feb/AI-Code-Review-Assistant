package com.shivansh.backend.controller;

import com.shivansh.backend.dto.request.CodeFileRequest;
import com.shivansh.backend.dto.response.CodeFileResponse;
import com.shivansh.backend.service.CodeFileService;
import com.shivansh.backend.upload.dto.ZipUploadResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class CodeFileController {

    private final CodeFileService codeFileService;

    @PostMapping("/projects/{projectId}/files")
    public ResponseEntity<CodeFileResponse> uploadCode(
            @PathVariable Long projectId,
            @Valid @RequestBody CodeFileRequest request) {

        CodeFileResponse response = codeFileService.uploadCode(projectId, request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping(
            value = "/projects/{projectId}/upload-zip",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<ZipUploadResponse> uploadZip(
            @PathVariable Long projectId,
            @RequestParam("file") MultipartFile zipFile) throws IOException {

        System.out.println("===============================");
        System.out.println("UPLOAD ZIP ENDPOINT HIT");
        System.out.println("===============================");

        ZipUploadResponse response = codeFileService.uploadZip(projectId, zipFile);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/projects/{projectId}/files")
    public ResponseEntity<List<CodeFileResponse>> getFiles(
            @PathVariable Long projectId) {

        return ResponseEntity.ok(
                codeFileService.getFilesByProject(projectId)
        );
    }

    @DeleteMapping("/files/{fileId}")
    public ResponseEntity<String> deleteFile(
            @PathVariable Long fileId) {

        codeFileService.deleteCodeFile(fileId);

        return ResponseEntity.ok("Code file deleted successfully");
    }
}