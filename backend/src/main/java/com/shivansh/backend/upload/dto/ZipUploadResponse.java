package com.shivansh.backend.upload.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ZipUploadResponse {

    private int totalFiles;
    private int savedFiles;
    private int ignoredFiles;
    private List<ExtractedFileDto> files;

}