package com.shivansh.backend.upload.impl;

import com.shivansh.backend.upload.service.ZipExtractionService;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

@Service
public class ZipExtractionServiceImpl implements ZipExtractionService {

    @Override
    public File extract(MultipartFile zipFile) throws IOException {

        File tempDir = Files.createTempDirectory("project_").toFile();

        try (ZipInputStream zis = new ZipInputStream(zipFile.getInputStream())) {

            ZipEntry entry;

            while ((entry = zis.getNextEntry()) != null) {

                File newFile = new File(tempDir, entry.getName());

                if (entry.isDirectory()) {
                    newFile.mkdirs();
                } else {

                    File parent = newFile.getParentFile();

                    if (!parent.exists()) {
                        parent.mkdirs();
                    }

                    try (FileOutputStream fos = new FileOutputStream(newFile)) {

                        byte[] buffer = new byte[4096];
                        int len;

                        while ((len = zis.read(buffer)) > 0) {
                            fos.write(buffer, 0, len);
                        }
                    }
                }

                zis.closeEntry();
            }
        }

        return tempDir;
    }
}