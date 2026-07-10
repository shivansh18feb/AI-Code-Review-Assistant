package com.shivansh.backend.controller;

import com.shivansh.backend.dto.request.ReviewRequest;
import com.shivansh.backend.dto.response.ReviewResponse;
import com.shivansh.backend.service.ReviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping("/{codeFileId}")
    public ResponseEntity<ReviewResponse> reviewCode(@PathVariable Long codeFileId, @Valid @RequestBody ReviewRequest request){
        ReviewResponse response = reviewService.reviewCode(codeFileId, request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReviewResponse> getReviewById(@PathVariable Long id){
        return ResponseEntity.ok(reviewService.getReviewById(id));
    }

    @GetMapping("/file/{codeFileId}")
    public ResponseEntity<List<ReviewResponse>> getReviewsByCodeFile(@PathVariable Long codeFileId){
        return ResponseEntity.ok(reviewService.getReviewsByCodeFile(codeFileId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteReview(@PathVariable Long id){
        reviewService.deleteReview(id);
        return ResponseEntity.ok("Review deleted successfully");
    }

    @PostMapping("/generate/{codeFileId}")
    public ResponseEntity<ReviewResponse> generateCode(@PathVariable Long codeFileId){
        ReviewResponse response = reviewService.generateAiReview(codeFileId);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<ReviewResponse>> getAllReviews(){
        return ResponseEntity.ok(reviewService.getAllReviews());
    }
}