package com.shivansh.backend.analysis.spotbugs;

public interface SpotBugsService {

    SpotBugsResponse analyze(Long codeFileId);

}