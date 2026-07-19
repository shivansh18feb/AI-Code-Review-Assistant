package com.shivansh.backend.analysis.pmd.parser;

import com.shivansh.backend.analysis.pmd.PmdIssue;
import com.shivansh.backend.analysis.pmd.PmdResponse;
import org.springframework.stereotype.Component;
import org.w3c.dom.*;

import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

@Component
public class PmdXmlParser {

    public PmdResponse parse(Path xmlReport) {

        List<PmdIssue> issues = new ArrayList<>();

        try {

            DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
            DocumentBuilder builder = factory.newDocumentBuilder();

            Document document = builder.parse(xmlReport.toFile());

            document.getDocumentElement().normalize();

            NodeList violations = document.getElementsByTagName("violation");

            for (int i = 0; i < violations.getLength(); i++) {

                Element violation = (Element) violations.item(i);

                int line = Integer.parseInt(
                        violation.getAttribute("beginline")
                );

                String rule = violation.getAttribute("rule");

                int priority = Integer.parseInt(
                        violation.getAttribute("priority")
                );

                String description =
                        violation.getTextContent().trim();

                issues.add(
                        new PmdIssue(
                                line,
                                rule,
                                priority,
                                description
                        )
                );

            }

        } catch (Exception e) {

            throw new RuntimeException("Failed to parse PMD XML.", e);

        }

        return new PmdResponse(issues);

    }

}