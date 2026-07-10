package com.shivansh.backend.repository;

import com.shivansh.backend.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByCodeFileId(Long codeFileId);
    List<Review> findByCodeFile_Project_User_Id(Long userId);
    Long countByCodeFile_Project_User_Id(Long userId);
}
