package com.shivansh.backend.analysis.pmd;

import com.shivansh.backend.analysis.pmd.parser.PmdXmlParser;
import com.shivansh.backend.analysis.pmd.runner.PmdRunner;
import com.shivansh.backend.analysis.pmd.util.TemporaryProjectCreator;
import com.shivansh.backend.entity.CodeFile;
import com.shivansh.backend.repository.CodeFileRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.nio.file.Path;

@Service
@RequiredArgsConstructor
@Slf4j
public class PmdServiceImpl implements PmdService {

    private final CodeFileRepository codeFileRepository;
    private final TemporaryProjectCreator temporaryProjectCreator;
    private final PmdRunner pmdRunner;
    private final PmdXmlParser pmdXmlParser;

    @Override
    public PmdResponse analyze(Long codeFileId) {

        CodeFile codeFile = codeFileRepository.findById(codeFileId)
                .orElseThrow(() -> new RuntimeException("Code file not found"));

        try {

            Path projectDir = temporaryProjectCreator.createProject(
                    codeFile.getFileName(),
                    codeFile.getContent()
            );

            Path xmlReport =
                    pmdRunner.runAnalysis(projectDir);

            return pmdXmlParser.parse(xmlReport);

        } catch (Exception e) {

            log.error("PMD analysis failed", e);

            throw new RuntimeException("PMD analysis failed", e);

        }

    }

}