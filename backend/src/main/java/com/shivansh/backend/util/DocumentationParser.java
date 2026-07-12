package com.shivansh.backend.util;

import org.springframework.stereotype.Component;

@Component
public class DocumentationParser {
    public String parse(String response){
        if(response == null || response.isBlank()){
            return "";
        }
        return response.trim();
    }
}
