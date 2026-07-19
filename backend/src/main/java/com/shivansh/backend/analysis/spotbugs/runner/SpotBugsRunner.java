package com.shivansh.backend.analysis.spotbugs.runner;

import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

@Component
public class SpotBugsRunner {

    public Path runAnalysis(Path projectDir)
            throws IOException, InterruptedException {

        String mvnCommand = System.getProperty("os.name")
                .toLowerCase()
                .contains("win")
                ? "mvn.cmd"
                : "mvn";

        ProcessBuilder builder = new ProcessBuilder(
                mvnCommand,
                "clean",
                "compile",
                "spotbugs:check"
        );

        builder.directory(projectDir.toFile());
        builder.redirectErrorStream(true);

        Process process = builder.start();

        String output = new String(
                process.getInputStream().readAllBytes(),
                StandardCharsets.UTF_8
        );

        int exitCode = process.waitFor();

        if (exitCode != 0) {
            throw new RuntimeException(
                    "SpotBugs execution failed.\n\n" + output
            );
        }

        Path targetDir = projectDir.resolve("target");

        System.out.println("===== Target Directory =====");

        if (Files.exists(targetDir)) {
            Files.walk(targetDir)
                    .forEach(System.out::println);
        }

        Path report = targetDir.resolve("spotbugsXml.xml");

        if (!Files.exists(report)) {
            throw new RuntimeException(
                    "SpotBugs report was not generated.\n\n" + output
            );
        }

        return report;
    }
}