package com.shivansh.backend.analysis.pmd.runner;

import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

@Component
public class PmdRunner {

    public Path runAnalysis(Path projectDir)
            throws IOException, InterruptedException {

        String mvnCommand = System.getProperty("os.name")
                .toLowerCase()
                .contains("win")
                ? "mvn.cmd"
                : "mvn";

        ProcessBuilder builder = new ProcessBuilder(
                mvnCommand,
                "pmd:pmd"
        );

        builder.directory(projectDir.toFile());
        builder.redirectErrorStream(true);

        Process process = builder.start();

        String output = new String(process.getInputStream().readAllBytes());

        int exitCode = process.waitFor();

        if (exitCode != 0) {
            throw new RuntimeException(
                    "PMD execution failed.\n\n" + output
            );
        }

        Path report = projectDir.resolve("target").resolve("pmd.xml");

        if (!Files.exists(report)) {
            throw new RuntimeException(
                    "PMD report was not generated.\n\n" + output
            );
        }

        return report;
    }
}