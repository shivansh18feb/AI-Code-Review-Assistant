package com.shivansh.backend.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class ReviewResponse {
    private Long id;

    private String review;

    private String status;

    private LocalDateTime reviewedAt;

    private Long codeFileId;
}
