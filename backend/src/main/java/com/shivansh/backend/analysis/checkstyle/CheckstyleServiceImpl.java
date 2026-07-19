package com.shivansh.backend.analysis.checkstyle;

import com.puppycrawl.tools.checkstyle.Checker;
import com.puppycrawl.tools.checkstyle.ConfigurationLoader;
import com.puppycrawl.tools.checkstyle.PropertiesExpander;
import com.puppycrawl.tools.checkstyle.api.Configuration;
import com.shivansh.backend.entity.CodeFile;
import com.shivansh.backend.repository.CodeFileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CheckstyleServiceImpl implements CheckstyleService {

    private final CodeFileRepository codeFileRepository;

    @Override
    public CheckstyleResponse analyze(Long codeFileId) {
        CodeFile codeFile = codeFileRepository.findById(codeFileId)
                .orElseThrow(() -> new RuntimeException("CodeFile Not Found"));
        String code = codeFile.getContent();
        return analyzeJavaCode(code);
    }

    private CheckstyleResponse analyzeJavaCode(String code) {

        try {

            Path tempFile = Files.createTempFile("checkstyle-", ".java");
            Files.writeString(tempFile, code);

            CheckstyleAuditListener listener = new CheckstyleAuditListener();

            Configuration configuration =
                    ConfigurationLoader.loadConfiguration(
                            "checkstyle.xml",
                            new PropertiesExpander(System.getProperties()),
                            ConfigurationLoader.IgnoredModulesOptions.OMIT
                    );

            Checker checker = new Checker();

            checker.setModuleClassLoader(Checker.class.getClassLoader());

            checker.configure(configuration);

            checker.addListener(listener);

            checker.process(List.of(tempFile.toFile()));

            checker.destroy();

            return CheckstyleResponse.builder()
                    .totalIssues(listener.getIssues().size())
                    .issues(listener.getIssues())
                    .build();

        } catch (Exception e) {

            throw new RuntimeException(e);

        }
    }
}
