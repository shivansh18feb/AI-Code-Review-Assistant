package com.shivansh.backend.upload.service;

import com.shivansh.backend.upload.dto.ExtractedFileDto;

import java.io.File;
import java.io.IOException;
import java.util.List;

public interface ProjectScannerService {

    List<ExtractedFileDto> scanProject(File projectDirectory) throws IOException;

}