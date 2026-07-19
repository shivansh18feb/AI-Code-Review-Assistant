package com.shivansh.backend.analysis.pmd;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pmd")
@RequiredArgsConstructor
public class PmdController {

    private final PmdService pmdService;

    @GetMapping("/{codeFileId}")
    public PmdResponse analyze(@PathVariable Long codeFileId) {
        return pmdService.analyze(codeFileId);
    }
}