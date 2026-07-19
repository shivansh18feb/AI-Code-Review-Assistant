package com.shivansh.backend.dto.response;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class CodeFileResponse {

    private Long id;

    private String fileName;

    private String relativePath;

    private String programmingLanguage;

    private String content;

    private LocalDateTime uploadedAt;

    private Long projectId;
}
