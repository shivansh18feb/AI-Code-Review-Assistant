package com.shivansh.backend.upload.service;

import java.io.File;
import java.io.IOException;
import org.springframework.web.multipart.MultipartFile;

public interface ZipExtractionService {

    File extract(MultipartFile zipFile) throws IOException;

}