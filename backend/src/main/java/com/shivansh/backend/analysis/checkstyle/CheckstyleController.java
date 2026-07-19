package com.shivansh.backend.analysis.checkstyle;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/checkstyle")
@RequiredArgsConstructor
public class CheckstyleController {
    private final CheckstyleService checkstyleService;
    @GetMapping("/{codeFileId}")
    public CheckstyleResponse analyze(@PathVariable Long codeFileId) {
        System.out.println("CHECKSTYLE API HIT");
        return checkstyleService.analyze(codeFileId);
    }
}
