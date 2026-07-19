package com.shivansh.backend.analysis.spotbugs.parser;

import com.shivansh.backend.analysis.spotbugs.SpotBugsIssue;
import com.shivansh.backend.analysis.spotbugs.SpotBugsResponse;
import org.springframework.stereotype.Component;
import org.w3c.dom.*;

import javax.xml.parsers.DocumentBuilderFactory;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

@Component
public class SpotBugsXmlParser {

    public SpotBugsResponse parse(Path xmlReport) {

        List<SpotBugsIssue> issues = new ArrayList<>();

        try {

            Document document = DocumentBuilderFactory
                    .newInstance()
                    .newDocumentBuilder()
                    .parse(xmlReport.toFile());

            document.getDocumentElement().normalize();

            NodeList bugInstances =
                    document.getElementsByTagName("BugInstance");

            for (int i = 0; i < bugInstances.getLength(); i++) {

                Element bug =
                        (Element) bugInstances.item(i);

                String type =
                        bug.getAttribute("type");

                String category =
                        bug.getAttribute("category");

                String priority =
                        bug.getAttribute("priority");

                int line = -1;

                NodeList sourceLines =
                        bug.getElementsByTagName("SourceLine");

                if (sourceLines.getLength() > 0) {

                    Element source =
                            (Element) sourceLines.item(0);

                    String start =
                            source.getAttribute("start");

                    if (!start.isBlank()) {
                        line = Integer.parseInt(start);
                    }
                }

                String message = "";

                NodeList longMessages =
                        bug.getElementsByTagName("LongMessage");

                if (longMessages.getLength() > 0) {
                    message =
                            longMessages.item(0).getTextContent();
                }

                issues.add(new SpotBugsIssue(
                        type,
                        category,
                        priority,
                        line,
                        message
                ));
            }

        } catch (Exception e) {
            throw new RuntimeException("Failed to parse SpotBugs XML", e);
        }

        return new SpotBugsResponse(issues);
    }
}