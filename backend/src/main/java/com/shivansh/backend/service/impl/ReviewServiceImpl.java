package com.shivansh.backend.service.impl;

import com.shivansh.backend.dto.request.ReviewRequest;
import com.shivansh.backend.dto.response.ReviewResponse;
import com.shivansh.backend.entity.CodeFile;
import com.shivansh.backend.entity.Review;
import com.shivansh.backend.entity.User;
import com.shivansh.backend.exception.CodeFileNotFoundException;
import com.shivansh.backend.exception.ReviewNotFoundException;
import com.shivansh.backend.exception.UserNotFoundException;
import com.shivansh.backend.repository.CodeFileRepository;
import com.shivansh.backend.repository.ReviewRepository;
import com.shivansh.backend.repository.UserRepository;
import com.shivansh.backend.service.OllamaService;
import com.shivansh.backend.service.ReviewService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;
    private final CodeFileRepository codeFileRepository;
    private final OllamaService ollamaService;
    private final UserRepository userRepository;

    @Override
    public ReviewResponse reviewCode(Long codeFileId, ReviewRequest request){
        CodeFile codeFile = codeFileRepository.findById(codeFileId)
                .orElseThrow(() -> new CodeFileNotFoundException("Code file not found with id: " + codeFileId));
        Review review = new Review();

        review.setReview(request.getReview());
        review.setStatus("SUCCESS");
        review.setCodeFile(codeFile);

        Review savedReview = reviewRepository.save(review);

        log.info("Review saved successfully. Review ID: {}", savedReview.getId());

        return mapToResponse(savedReview);
    }

    @Override
    public ReviewResponse generateAiReview(Long codeField){
        CodeFile codeFile = codeFileRepository.findById(codeField)
                .orElseThrow(() -> new CodeFileNotFoundException("Code file not found with id: " + codeField));
        String aiReview = ollamaService.generateReview(codeFile);
        Review review = new Review();

        review.setReview(aiReview);
        review.setStatus("AI_GENERATED");
        review.setCodeFile(codeFile);

        Review savedReview = reviewRepository.save(review);

        log.info("Review review generated successfully. Review ID: {}", savedReview.getId());

        return mapToResponse(savedReview);
    }

    @Override
    public ReviewResponse getReviewById(Long id){
        Review review = reviewRepository.findById(id)
                .orElseThrow(() ->
                        new ReviewNotFoundException("Review not found with id: " + id));

        return mapToResponse(review);
    }

    @Override
    public List<ReviewResponse> getReviewsByCodeFile(Long codeFileId){
        codeFileRepository.findById(codeFileId)
                .orElseThrow(() -> new CodeFileNotFoundException("Code file not found with id: " + codeFileId));

        List<Review> reviews = reviewRepository.findByCodeFileId(codeFileId);

        return reviews.stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public void deleteReview(Long id){
        Review review = reviewRepository.findById(id)
                .orElseThrow(() ->
                        new ReviewNotFoundException("Review not found with id: " + id));
        reviewRepository.delete(review);
        log.info("Review deleted successfully. Review ID: {}", id);
    }

    private User getCurrentUser() {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found"));
    }

    private ReviewResponse mapToResponse(Review review){
        ReviewResponse response = new ReviewResponse();

        response.setId(review.getId());
        response.setReview(review.getReview());
        response.setStatus(review.getStatus());
        response.setReviewedAt(review.getReviewedAt());
        response.setCodeFileId(review.getCodeFile().getId());

        return response;
    }

    @Override
    public List<ReviewResponse> getAllReviews() {

        User currentUser = getCurrentUser();

        return reviewRepository
                .findByCodeFile_Project_User_Id(currentUser.getId())
                .stream()
                .map(this::mapToResponse)
                .toList();
    }
}
