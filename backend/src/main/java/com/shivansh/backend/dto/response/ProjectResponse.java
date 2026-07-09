package com.shivansh.backend.dto.response;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class ProjectResponse {

    private Long id;

    private String projectName;

    private String projectDescription;

    private String programmingLanguage;

    private String githubUrl;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}