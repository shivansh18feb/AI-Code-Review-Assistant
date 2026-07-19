package com.shivansh.backend.upload.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExtractedFileDto {

    private String fileName;
    private String relativePath;
    private String language;
    private String content;

}