package com.shivansh.backend.analysis.spotbugs;

import com.shivansh.backend.analysis.pmd.util.TemporaryProjectCreator;
import com.shivansh.backend.analysis.spotbugs.parser.SpotBugsXmlParser;
import com.shivansh.backend.analysis.spotbugs.runner.SpotBugsRunner;
import com.shivansh.backend.entity.CodeFile;
import com.shivansh.backend.repository.CodeFileRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.nio.file.Path;

@Service
@RequiredArgsConstructor
@Slf4j
public class SpotBugsServiceImpl implements SpotBugsService {

    private final CodeFileRepository codeFileRepository;
    private final TemporaryProjectCreator temporaryProjectCreator;
    private final SpotBugsRunner spotBugsRunner;
    private final SpotBugsXmlParser spotBugsXmlParser;

    @Override
    public SpotBugsResponse analyze(Long codeFileId) {

        CodeFile codeFile = codeFileRepository.findById(codeFileId)
                .orElseThrow(() -> new RuntimeException("Code file not found"));

        try {

            Path projectDir = temporaryProjectCreator.createProject(
                    codeFile.getFileName(),
                    codeFile.getContent()
            );

            Path xmlReport = spotBugsRunner.runAnalysis(projectDir);

            return spotBugsXmlParser.parse(xmlReport);

        } catch (Exception e) {

            log.error("SpotBugs analysis failed", e);

            throw new RuntimeException("SpotBugs analysis failed", e);

        }

    }
}