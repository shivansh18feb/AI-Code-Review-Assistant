package com.shivansh.backend.analysis.pmd;

public interface PmdService {
    PmdResponse analyze(Long codeFileId);
}
