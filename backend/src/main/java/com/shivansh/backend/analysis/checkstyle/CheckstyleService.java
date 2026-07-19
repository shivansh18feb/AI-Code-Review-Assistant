package com.shivansh.backend.analysis.checkstyle;

public interface CheckstyleService {
    CheckstyleResponse analyze(Long codeFileId);
}
