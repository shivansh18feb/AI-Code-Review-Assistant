package com.shivansh.backend.analysis.checkstyle;

import com.puppycrawl.tools.checkstyle.api.AuditEvent;
import com.puppycrawl.tools.checkstyle.api.AuditListener;

import java.util.ArrayList;
import java.util.List;

public class CheckstyleAuditListener implements AuditListener {

    private final List<CheckstyleIssue> issues = new ArrayList<>();

    public List<CheckstyleIssue> getIssues() {
        return issues;
    }

    @Override
    public void auditStarted(AuditEvent event) {
    }

    @Override
    public void auditFinished(AuditEvent event) {
    }

    @Override
    public void fileStarted(AuditEvent event) {
    }

    @Override
    public void fileFinished(AuditEvent event) {
    }

    @Override
    public void addError(AuditEvent event) {

        issues.add(
                CheckstyleIssue.builder()
                        .line(event.getLine())
                        .column(event.getColumn())
                        .severity(
                                event.getSeverityLevel() == null
                                        ? "INFO"
                                        : event.getSeverityLevel().getName()
                        )
                        .message(event.getMessage())
                        .build()
        );
    }

    @Override
    public void addException(AuditEvent event, Throwable throwable) {

        throwable.printStackTrace();

    }
}