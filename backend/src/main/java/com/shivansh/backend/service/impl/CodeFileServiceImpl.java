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

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class CodeFileServiceImpl implements CodeFileService {

    private final CodeFileRepository codeFileRepository;
    private final ProjectRepository projectRepository;
    private final ReviewRepository reviewRepository;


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
    public CodeFileResponse uploadCode(Long projectId, CodeFileRequest request){
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() ->
                        new ProjectNotFoundException("Project not found with id: " + projectId));

        CodeFile codeFile = new CodeFile();

        codeFile.setFileName(request.getFileName());
        codeFile.setProgrammingLanguage(request.getProgrammingLanguage());
        codeFile.setContent(request.getContent());
        codeFile.setProject(project);

        CodeFile savedFile = codeFileRepository.save(codeFile);
        log.info("Code file has been saved with id: {}", savedFile.getId());

        return mapToResponse(savedFile);
    }

    private CodeFileResponse mapToResponse(CodeFile codeFile){
        return CodeFileResponse.builder()
                .id(codeFile.getId())
                .fileName(codeFile.getFileName())
                .programmingLanguage(codeFile.getProgrammingLanguage())
                .content(codeFile.getContent())
                .uploadedAt(codeFile.getCreatedAt())
                .projectId(codeFile.getProject().getId())
                .build();
    }

}
