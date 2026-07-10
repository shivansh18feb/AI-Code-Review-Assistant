package com.shivansh.backend.controller;

import com.shivansh.backend.dto.response.AIHealthResponse;
import com.shivansh.backend.service.OllamaService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AIHealthController {


    private final OllamaService ollamaService;

    @GetMapping("/health")
    public ResponseEntity<AIHealthResponse> health(){
        if(ollamaService.isAvailable()){
            return ResponseEntity.ok(
                    new AIHealthResponse(
                            "UP",
                            "Ollama AI service is available"
                    )
            );
        }
        return ResponseEntity.status(503)
                .body(
                        new AIHealthResponse(
                                "DOWN",
                                "Ollama AI service is unavailable"
                        )
                );
    }
}
