package com.shivansh.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class DashboardStatsResponse {
    private Long totalProjects;
    private Long totalFiles;
    private Long totalReviews;

}
