package com.shivansh.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AIHealthResponse {
    private String status;
    private String message;
}
