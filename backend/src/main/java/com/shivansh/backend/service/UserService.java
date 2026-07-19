package com.shivansh.backend.service;

import com.shivansh.backend.dto.request.LoginRequestDto;
import com.shivansh.backend.dto.request.ResetPasswordRequest;
import com.shivansh.backend.dto.response.LoginResponseDto;
import com.shivansh.backend.dto.request.UserRequestDto;
import com.shivansh.backend.dto.response.UserResponseDto;

import java.util.List;
import java.util.Optional;

public interface UserService {
    UserResponseDto registerUser(UserRequestDto user);
    List<UserResponseDto> getAllUsers();
    Optional<UserResponseDto> getUserById(Long id);
    UserResponseDto updateUser(Long id, UserRequestDto user);
    void deleteUser(Long id);
    LoginResponseDto loginUser(LoginRequestDto user);
    void resetPassword(ResetPasswordRequest request);
}
