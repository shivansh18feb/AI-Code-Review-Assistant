package com.shivansh.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RefactorResponse {
    private String originalCode;
    private String refactoredCode;
    private String summary;
    private List<String> changesMade;
    private List<String> bestPractices;
}
