package com.shivansh.backend.analysis.spotbugs;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/spotbugs")
@RequiredArgsConstructor
public class SpotBugsController {

    private final SpotBugsService spotBugsService;

    @GetMapping("/{codeFileId}")
    public SpotBugsResponse analyze(@PathVariable Long codeFileId) {
        return spotBugsService.analyze(codeFileId);
    }

}