package com.shivansh.backend.service;

import com.shivansh.backend.dto.request.ReviewRequest;
import com.shivansh.backend.dto.response.ReviewResponse;

import java.util.List;

public interface ReviewService {
    ReviewResponse reviewCode(Long codeFileId, ReviewRequest request);
    ReviewResponse generateAiReview(Long codeFileId);
    ReviewResponse getReviewById(Long id);
    List<ReviewResponse> getReviewsByCodeFile(Long codeFileId);
    List<ReviewResponse> getAllReviews();
    void deleteReview(Long id);
}