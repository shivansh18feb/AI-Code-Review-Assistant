package com.shivansh.backend.controller;

import com.shivansh.backend.dto.response.ProjectResponse;
import com.shivansh.backend.dto.response.UserResponseDto;
import com.shivansh.backend.entity.Project;
import com.shivansh.backend.entity.User;
import com.shivansh.backend.repository.ProjectRepository;
import com.shivansh.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Admin-only REST controller.
 * All endpoints require the caller to have ROLE_ADMIN.
 * Base URL: /api/admin
 */
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;

    /** GET /api/admin/users  — list every registered user */
    @GetMapping("/users")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserResponseDto>> getAllUsers() {
        List<UserResponseDto> users = userRepository.findAll()
                .stream()
                .map(this::mapUser)
                .toList();
        return ResponseEntity.ok(users);
    }

    /** DELETE /api/admin/users/{id}  — delete a user account */
    @DeleteMapping("/users/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deleteUser(@PathVariable Long id) {
        userRepository.deleteById(id);
        return ResponseEntity.ok("User deleted successfully");
    }

    /** GET /api/admin/projects  — list every project across all users */
    @GetMapping("/projects")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ProjectResponse>> getAllProjects() {
        List<ProjectResponse> projects = projectRepository.findAll()
                .stream()
                .map(this::mapProject)
                .toList();
        return ResponseEntity.ok(projects);
    }

    /** GET /api/admin/users/{userId}/projects  — list projects for a specific user */
    @GetMapping("/users/{userId}/projects")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ProjectResponse>> getProjectsByUser(@PathVariable Long userId) {
        List<ProjectResponse> projects = projectRepository.findByUser_Id(userId)
                .stream()
                .map(this::mapProject)
                .toList();
        return ResponseEntity.ok(projects);
    }

    /** DELETE /api/admin/projects/{id}  — force-delete any project */
    @DeleteMapping("/projects/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deleteProject(@PathVariable Long id) {
        projectRepository.deleteById(id);
        return ResponseEntity.ok("Project deleted successfully");
    }

    // ── Mappers ──────────────────────────────────────────────────────────────

    private UserResponseDto mapUser(User user) {
        return new UserResponseDto(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole() != null ? user.getRole().name() : "USER"
        );
    }

    private ProjectResponse mapProject(Project p) {
        ProjectResponse r = new ProjectResponse();
        r.setId(p.getId());
        r.setProjectName(p.getProjectName());
        r.setProjectDescription(p.getProjectDescription());
        r.setProgrammingLanguage(p.getProgrammingLanguage());
        r.setGithubUrl(p.getGithubUrl());
        r.setCreatedAt(p.getCreatedAt());
        r.setUpdatedAt(p.getUpdatedAt());
        return r;
    }
}
