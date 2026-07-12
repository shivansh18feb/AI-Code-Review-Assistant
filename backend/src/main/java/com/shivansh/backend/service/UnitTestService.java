package com.shivansh.backend.service;

import com.shivansh.backend.dto.response.UnitTestResponse;

public interface UnitTestService {
    UnitTestResponse generateUnitTests(Long codeFileId);
}
