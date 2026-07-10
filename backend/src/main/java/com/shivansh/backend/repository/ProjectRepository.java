package com.shivansh.backend.repository;

import com.shivansh.backend.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, Long> {

    List<Project> findByUser_Id(Long userId);

    Optional<Project> findByIdAndUser_Id(Long projectId, Long userId);

    Long countByUser_Id(Long userId);
}
