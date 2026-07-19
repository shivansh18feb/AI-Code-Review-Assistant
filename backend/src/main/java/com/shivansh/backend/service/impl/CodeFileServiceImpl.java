package com.shivansh.backend.service.impl;

import com.shivansh.backend.dto.request.CodeFileRequest;
import com.shivansh.backend.dto.response.CodeFileResponse;
import com.shivansh.backend.entity.CodeFile;
import com.shivansh.backend.entity.Project;
import com.shivansh.backend.exception.CodeFileNotFoundException;
import com.shivansh.backend.exception.ProjectNotFoundException;
import com.shivansh.backend.repository.CodeFileRepository;
import com.shivansh.backend.repository.ProjectRepository;
import com.shivansh.backend.repository.ReviewRepository;
import com.shivansh.backend.service.CodeFileService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import com.shivansh.backend.upload.dto.ExtractedFileDto;
import com.shivansh.backend.upload.dto.ZipUploadResponse;
import com.shivansh.backend.upload.service.ProjectScannerService;
import com.shivansh.backend.upload.service.ZipExtractionService;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class CodeFileServiceImpl implements CodeFileService {

    private final CodeFileRepository codeFileRepository;
    private final ProjectRepository projectRepository;
    private final ReviewRepository reviewRepository;
    private final ZipExtractionService zipExtractionService;
    private final ProjectScannerService projectScannerService;


    @Override
    public List<CodeFileResponse> getFilesByProject(Long projectId) {
        projectRepository.findById(projectId)
                .orElseThrow(() ->
                        new ProjectNotFoundException("Project not found with id: " + projectId));

        List<CodeFile> codeFiles = codeFileRepository.findByProjectId(projectId);

        return codeFiles.stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public void deleteCodeFile(Long fileId){
        CodeFile codeFile = codeFileRepository.findById(fileId)
                .orElseThrow(() -> new CodeFileNotFoundException("Code file not found with id: " + fileId));
        codeFileRepository.delete(codeFile);
        log.info("Code file has been deleted successfully. File ID: {}", fileId);
    }

    @Override
    public CodeFileResponse uploadCode(Long projectId, CodeFileRequest request) {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() ->
                        new ProjectNotFoundException("Project not found with id: " + projectId));

        CodeFile codeFile = new CodeFile();

        codeFile.setFileName(request.getFileName());
        codeFile.setRelativePath(request.getFileName());   // Added
        codeFile.setProgrammingLanguage(request.getProgrammingLanguage());
        codeFile.setContent(request.getContent());
        codeFile.setProject(project);

        CodeFile savedFile = codeFileRepository.save(codeFile);

        log.info("Code uploaded successfully: {}", savedFile.getFileName());

        return mapToResponse(savedFile);
    }

    private CodeFileResponse mapToResponse(CodeFile codeFile) {

        return CodeFileResponse.builder()
                .id(codeFile.getId())
                .fileName(codeFile.getFileName())
                .relativePath(codeFile.getRelativePath())   // Added
                .programmingLanguage(codeFile.getProgrammingLanguage())
                .content(codeFile.getContent())
                .uploadedAt(codeFile.getCreatedAt())
                .projectId(codeFile.getProject().getId())
                .build();
    }

    @Override
    public ZipUploadResponse uploadZip(Long projectId, MultipartFile zipFile) throws IOException {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() ->
                        new ProjectNotFoundException("Project not found with id: " + projectId));

        File extractedDirectory = zipExtractionService.extract(zipFile);

        List<ExtractedFileDto> extractedFiles =
                projectScannerService.scanProject(extractedDirectory);

        List<ExtractedFileDto> savedFiles = new ArrayList<>();

        int ignoredFiles = 0;

        for (ExtractedFileDto dto : extractedFiles) {

            try {

                CodeFile codeFile = new CodeFile();

                codeFile.setFileName(dto.getFileName());
                codeFile.setRelativePath(dto.getRelativePath());   // <-- Add this line
                codeFile.setProgrammingLanguage(dto.getLanguage());
                codeFile.setContent(dto.getContent());
                codeFile.setProject(project);

                codeFileRepository.save(codeFile);

                savedFiles.add(dto);

            } catch (Exception e) {

                ignoredFiles++;

                log.error("Failed to save file: {}", dto.getFileName(), e);

            }
        }

        return new ZipUploadResponse(
                extractedFiles.size(),
                savedFiles.size(),
                ignoredFiles,
                savedFiles
        );
    }

}
