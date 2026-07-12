package com.shivansh.backend.service.impl;

import com.shivansh.backend.ai.PromptBuilder;
import com.shivansh.backend.config.OllamaProperties;
import com.shivansh.backend.dto.ollama.OllamaRequest;
import com.shivansh.backend.dto.ollama.OllamaResponse;
import com.shivansh.backend.entity.CodeFile;
import com.shivansh.backend.exception.OllamaUnavailableException;
import com.shivansh.backend.service.OllamaService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Slf4j
@Service
@RequiredArgsConstructor
public class OllamaServiceImpl implements OllamaService {

    private final RestTemplate restTemplate;
    private final PromptBuilder promptBuilder;
    private final OllamaProperties ollamaProperties;


    @Override
    public String generateReview(CodeFile codeFile) {

        String prompt = promptBuilder.buildPrompt(codeFile);

        OllamaRequest request = new OllamaRequest(
                ollamaProperties.getModel(),
                prompt,
                false
        );

        try{
            log.info("Sending request to Ollama...");
            OllamaResponse response = restTemplate.postForObject(
                    ollamaProperties.getBaseUrl() + ollamaProperties.getGenerateEndpoint(),
                    request,
                    OllamaResponse.class
            );
            if(response == null || response.getResponse() == null){
                throw new OllamaUnavailableException("No response received from Ollama");
            }
            log.info("AI review generated successfully");
            return response.getResponse();
        }catch (Exception ex){
            log.error("Unable to connect Ollama AI service", ex);
            throw new OllamaUnavailableException(
                    "Unable to connect to Ollama AI service."
            );
        }
    }

    @Override
    public boolean isAvailable() {
        try{
            restTemplate.getForObject(
                    ollamaProperties.getBaseUrl() + "/api/tags", String.class);
            return true;
        }catch (Exception ex){
            log.warn("Ollama health check failed", ex);
            return false;
        }
    }

    @Override
    public String generateRefactoring(CodeFile codeFile) {

        String prompt = promptBuilder.buildRefactorPrompt(codeFile);

        OllamaRequest request = new OllamaRequest(
                ollamaProperties.getModel(),
                prompt,
                false
        );

        try {

            log.info("Sending refactoring request to Ollama...");

            OllamaResponse response = restTemplate.postForObject(
                    ollamaProperties.getBaseUrl() + ollamaProperties.getGenerateEndpoint(),
                    request,
                    OllamaResponse.class
            );

            if (response == null || response.getResponse() == null) {
                throw new OllamaUnavailableException("No response received from Ollama");
            }

            log.info("AI refactoring generated successfully");

            return response.getResponse();

        } catch (Exception ex) {

            log.error("Unable to connect Ollama AI service", ex);

            throw new OllamaUnavailableException(
                    "Unable to connect to Ollama AI service."
            );
        }
    }

    @Override
    public String generateQualityScore(CodeFile codeFile) {

        String prompt = promptBuilder.buildQualityScorePrompt(codeFile);

        OllamaRequest request = new OllamaRequest(
                ollamaProperties.getModel(),
                prompt,
                false
        );

        try {

            log.info("Sending quality score request to Ollama...");

            OllamaResponse response = restTemplate.postForObject(
                    ollamaProperties.getBaseUrl() + ollamaProperties.getGenerateEndpoint(),
                    request,
                    OllamaResponse.class
            );

            if (response == null || response.getResponse() == null) {
                throw new OllamaUnavailableException("No response received from Ollama");
            }

            log.info("Quality score generated successfully");

            return response.getResponse();

        } catch (Exception ex) {

            log.error("Unable to connect to Ollama AI service", ex);

            throw new OllamaUnavailableException(
                    "Unable to connect to Ollama AI service."
            );
        }
    }

    @Override
    public String generateUnitTests(String programmingLanguage, String code) {

        String prompt = promptBuilder.buildUnitTestPrompt(programmingLanguage, code);

        OllamaRequest request = new OllamaRequest(
                ollamaProperties.getModel(),
                prompt,
                false
        );

        try {

            log.info("Sending unit test generation request to Ollama...");

            OllamaResponse response = restTemplate.postForObject(
                    ollamaProperties.getBaseUrl() + ollamaProperties.getGenerateEndpoint(),
                    request,
                    OllamaResponse.class
            );

            if (response == null || response.getResponse() == null) {
                throw new OllamaUnavailableException("No response received from Ollama");
            }

            log.info("Unit tests generated successfully");

            return response.getResponse();

        } catch (Exception ex) {

            log.error("Unable to connect to Ollama AI service", ex);

            throw new OllamaUnavailableException(
                    "Unable to connect to Ollama AI service."
            );
        }
    }

    @Override
    public String generateDocumentation(String programmingLanguage, String code) {

        String prompt = promptBuilder.buildDocumentationPrompt(programmingLanguage, code);

        OllamaRequest request = new OllamaRequest(
                ollamaProperties.getModel(),
                prompt,
                false
        );

        try {

            log.info("Sending documentation generation request to Ollama...");

            OllamaResponse response = restTemplate.postForObject(
                    ollamaProperties.getBaseUrl() + ollamaProperties.getGenerateEndpoint(),
                    request,
                    OllamaResponse.class
            );

            if (response == null || response.getResponse() == null) {
                throw new OllamaUnavailableException("No response received from Ollama");
            }

            log.info("Documentation generated successfully");

            return response.getResponse();

        } catch (Exception ex) {

            log.error("Unable to connect to Ollama AI service", ex);

            throw new OllamaUnavailableException(
                    "Unable to connect to Ollama AI service."
            );
        }
    }
}
