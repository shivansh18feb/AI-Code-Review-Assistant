package com.shivansh.backend.analysis.pmd.util;

import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;

@Component
public class TemporaryProjectCreator {

    public Path createProject(String fileName, String javaCode) throws IOException {

        // Create temporary project directory
        Path projectDir = Files.createTempDirectory("analysis-project-");

        // Create src/main/java directory
        Path javaDir = projectDir
                .resolve("src")
                .resolve("main")
                .resolve("java");

        Files.createDirectories(javaDir);

        // Write uploaded Java source
        Files.writeString(
                javaDir.resolve(fileName),
                javaCode
        );

        // Create temporary pom.xml
        String pom = """
                <project xmlns="http://maven.apache.org/POM/4.0.0"
                         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">

                    <modelVersion>4.0.0</modelVersion>

                    <groupId>temp</groupId>
                    <artifactId>analysis-project</artifactId>
                    <version>1.0</version>

                    <properties>
                        <maven.compiler.source>21</maven.compiler.source>
                        <maven.compiler.target>21</maven.compiler.target>
                    </properties>

                    <build>
                        <plugins>

                            <!-- PMD -->
                            <plugin>
                                <groupId>org.apache.maven.plugins</groupId>
                                <artifactId>maven-pmd-plugin</artifactId>
                                <version>3.26.0</version>

                                <configuration>
                                    <rulesets>
                                        <ruleset>pmd-rules.xml</ruleset>
                                    </rulesets>

                                    <targetJdk>21</targetJdk>

                                    <format>xml</format>

                                    <linkXRef>false</linkXRef>

                                    <outputDirectory>${project.build.directory}</outputDirectory>
                                </configuration>
                            </plugin>

                            <!-- SpotBugs -->
                            <plugin>
                                <groupId>com.github.spotbugs</groupId>
                                <artifactId>spotbugs-maven-plugin</artifactId>
                                <version>4.9.3.0</version>

                                <configuration>
                                    <xmlOutput>true</xmlOutput>
                                    <failOnError>false</failOnError>
                                </configuration>
                            </plugin>

                        </plugins>
                    </build>

                </project>
                """;

        Files.writeString(
                projectDir.resolve("pom.xml"),
                pom
        );

        // Copy PMD rules file
        ClassPathResource resource = new ClassPathResource("pmd-rules.xml");

        try (InputStream inputStream = resource.getInputStream()) {

            Files.copy(
                    inputStream,
                    projectDir.resolve("pmd-rules.xml"),
                    StandardCopyOption.REPLACE_EXISTING
            );

        }

        return projectDir;
    }
}