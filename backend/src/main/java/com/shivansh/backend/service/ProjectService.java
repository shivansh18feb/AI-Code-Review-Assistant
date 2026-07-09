package com.shivansh.backend.service;

import com.shivansh.backend.dto.request.ProjectRequest;
import com.shivansh.backend.dto.response.ProjectResponse;
import com.shivansh.backend.entity.Project;
import com.shivansh.backend.entity.User;
import com.shivansh.backend.exception.ProjectNotFoundException;
import com.shivansh.backend.exception.UserNotFoundException;
import com.shivansh.backend.repository.ProjectRepository;
import com.shivansh.backend.repository.UserRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

    private static final Logger logger =
            LoggerFactory.getLogger(ProjectService.class);

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    public ProjectService(ProjectRepository projectRepository, UserRepository userRepository) {
        this.projectRepository = projectRepository;
        this.userRepository = userRepository;
    }
    private User getCurrentUser() {
        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found"));
    }

    public ProjectResponse createProject(ProjectRequest projectRequest) {

        User currentUser = getCurrentUser();

        logger.info("Creating project '{}' for user '{}'",
                projectRequest.getProjectName(),
                currentUser.getEmail());

        Project project = new Project();

        project.setProjectName(projectRequest.getProjectName());
        project.setProjectDescription(projectRequest.getProjectDescription());
        project.setProgrammingLanguage(projectRequest.getProgrammingLanguage());
        project.setGithubUrl(projectRequest.getGithubUrl());

        project.setUser(currentUser);

        Project savedProject = projectRepository.save(project);

        logger.info("Project '{}' created successfully with id {}",
                savedProject.getProjectName(),
                savedProject.getId());

        return mapToResponse(savedProject);
    }

    public List<ProjectResponse> getAllProjects() {

        User currentUser = getCurrentUser();

        logger.info("Fetching all projects for user '{}'",
                currentUser.getEmail());

        List<Project> projects = projectRepository.findByUser_Id(currentUser.getId());

        return projects.stream()
                .map(this::mapToResponse)
                .toList();
    }

    public ProjectResponse getProjectById(Long projectId) {

        User currentUser = getCurrentUser();

        logger.info("Fetching project {} for user '{}'",
                projectId,
                currentUser.getEmail());

        Project project = projectRepository
                .findByIdAndUser_Id(projectId, currentUser.getId())
                .orElseThrow(() -> new ProjectNotFoundException("Project not found"));

        return mapToResponse(project);
    }

    public ProjectResponse updateProject(Long projectId, ProjectRequest projectRequest) {

        User currentUser = getCurrentUser();

        logger.info("Updating project {} for user '{}'",
                projectId,
                currentUser.getEmail());

        Project project = projectRepository
                .findByIdAndUser_Id(projectId, currentUser.getId())
                .orElseThrow(() -> new ProjectNotFoundException("Project not found"));

        project.setProjectName(projectRequest.getProjectName());
        project.setProjectDescription(projectRequest.getProjectDescription());
        project.setProgrammingLanguage(projectRequest.getProgrammingLanguage());
        project.setGithubUrl(projectRequest.getGithubUrl());

        Project updatedProject = projectRepository.save(project);

        logger.info("Project {} updated successfully",
                updatedProject.getId());

        return mapToResponse(updatedProject);
    }

    public void deleteProject(Long projectId) {

        User currentUser = getCurrentUser();

        logger.info("Deleting project {} for user '{}'",
                projectId,
                currentUser.getEmail());

        Project project = projectRepository
                .findByIdAndUser_Id(projectId, currentUser.getId())
                .orElseThrow(() -> new ProjectNotFoundException("Project not found"));

        projectRepository.delete(project);

        logger.info("Project {} deleted successfully",
                projectId);
    }

    private ProjectResponse mapToResponse(Project project) {

        ProjectResponse projectResponse = new ProjectResponse();

        projectResponse.setId(project.getId());
        projectResponse.setProjectName(project.getProjectName());
        projectResponse.setProjectDescription(project.getProjectDescription());
        projectResponse.setProgrammingLanguage(project.getProgrammingLanguage());
        projectResponse.setGithubUrl(project.getGithubUrl());
        projectResponse.setCreatedAt(project.getCreatedAt());
        projectResponse.setUpdatedAt(project.getUpdatedAt());

        return projectResponse;
    }
}