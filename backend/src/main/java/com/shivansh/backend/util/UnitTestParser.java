package com.shivansh.backend.util;

import org.springframework.stereotype.Component;

@Component
public class UnitTestParser {

    public String parse(String response) {

        if (response == null) {
            return "";
        }

        return response
                .replaceAll("(?s)^```\\w*\\n", "")
                .replaceAll("\\n```$", "")
                .trim();
    }
}