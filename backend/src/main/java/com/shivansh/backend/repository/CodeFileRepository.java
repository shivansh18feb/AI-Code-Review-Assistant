package com.shivansh.backend.repository;

import com.shivansh.backend.entity.CodeFile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CodeFileRepository extends JpaRepository<CodeFile, Long> {
    List<CodeFile> findByProjectId(Long projectId);
    List<CodeFile> findByProject_User_Id(Long userId);
    Long countByProject_User_Id(Long userId);
}
