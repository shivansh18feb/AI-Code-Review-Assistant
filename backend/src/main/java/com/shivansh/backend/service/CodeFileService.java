package com.shivansh.backend.service;

import com.shivansh.backend.dto.request.CodeFileRequest;
import com.shivansh.backend.dto.response.CodeFileResponse;

import java.util.List;

public interface CodeFileService {

    CodeFileResponse uploadCode(Long projectId, CodeFileRequest request);
    List<CodeFileResponse> getFilesByProject(Long projectId);
    void deleteCodeFile(Long fileId);
}
