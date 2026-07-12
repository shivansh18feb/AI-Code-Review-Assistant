package com.shivansh.backend.service;

import com.shivansh.backend.dto.response.RefactorResponse;

public interface RefactorService {
    RefactorResponse refactorCode(Long codeFileId);
}
