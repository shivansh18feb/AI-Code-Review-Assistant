package com.shivansh.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProjectRequest {

    @NotBlank(message = "Project name is required")
    private String projectName;

    private String projectDescription;

    @NotBlank(message = "Programming language is required")
    private String programmingLanguage;

    private String githubUrl;
}
