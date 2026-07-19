package com.shivansh.backend.upload.impl;

import com.shivansh.backend.upload.dto.ExtractedFileDto;
import com.shivansh.backend.upload.service.ProjectScannerService;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.util.ArrayList;
import java.util.List;

@Service
public class ProjectScannerServiceImpl implements ProjectScannerService {

    private static final List<String> IGNORED_DIRECTORIES = List.of(
            ".git",
            "target",
            "build",
            "node_modules",
            ".idea",
            ".vscode",
            "dist",
            "out"
    );

    @Override
    public List<ExtractedFileDto> scanProject(File projectDirectory) throws IOException {

        List<ExtractedFileDto> files = new ArrayList<>();

        scan(projectDirectory, projectDirectory, files);

        return files;
    }

    private void scan(File root, File current, List<ExtractedFileDto> files) throws IOException {

        if (current.isDirectory()) {

            if (IGNORED_DIRECTORIES.contains(current.getName())) {
                return;
            }

            File[] children = current.listFiles();

            if (children != null) {
                for (File child : children) {
                    scan(root, child, files);
                }
            }

            return;
        }

        String language = detectLanguage(current.getName());

        if (language == null) {
            return;
        }

        String relativePath = root.toPath()
                .relativize(current.toPath())
                .toString();

        String content = Files.readString(current.toPath());

        files.add(new ExtractedFileDto(
                current.getName(),
                relativePath,
                language,
                content
        ));
    }

    private String detectLanguage(String fileName) {

        String lower = fileName.toLowerCase();

        if (lower.endsWith(".java")) return "JAVA";
        if (lower.endsWith(".js")) return "JAVASCRIPT";
        if (lower.endsWith(".ts")) return "TYPESCRIPT";
        if (lower.endsWith(".py")) return "PYTHON";
        if (lower.endsWith(".cpp")) return "CPP";
        if (lower.endsWith(".c")) return "C";
        if (lower.endsWith(".cs")) return "CSHARP";
        if (lower.endsWith(".go")) return "GO";
        if (lower.endsWith(".kt")) return "KOTLIN";

        return null;
    }
}