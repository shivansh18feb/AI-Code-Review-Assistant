package com.shivansh.backend.service.impl;

import com.shivansh.backend.dto.response.DashboardStatsResponse;
import com.shivansh.backend.entity.User;
import com.shivansh.backend.exception.UserNotFoundException;
import com.shivansh.backend.repository.CodeFileRepository;
import com.shivansh.backend.repository.ProjectRepository;
import com.shivansh.backend.repository.ReviewRepository;
import com.shivansh.backend.repository.UserRepository;
import com.shivansh.backend.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final ProjectRepository projectRepository;
    private final CodeFileRepository codeFileRepository;
    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));
    }

    @Override
    public DashboardStatsResponse getDashboardStats() {

        User currentUser = getCurrentUser();

        Long totalProjects =
                projectRepository.countByUser_Id(currentUser.getId());

        Long totalFiles =
                codeFileRepository.countByProject_User_Id(currentUser.getId());

        Long totalReviews =
                reviewRepository.countByCodeFile_Project_User_Id(currentUser.getId());

        return new DashboardStatsResponse(
                totalProjects,
                totalFiles,
                totalReviews
        );
    }
}