package com.shivansh.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CodeFileRequest {

    @NotBlank(message = "File name is required")
    private String fileName;

    @NotBlank(message = "Language is required")
    private String programmingLanguage;

    @NotBlank(message = "Content is required")
    private String content;
}
