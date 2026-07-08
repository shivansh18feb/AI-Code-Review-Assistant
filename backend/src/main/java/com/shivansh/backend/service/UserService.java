package com.shivansh.backend.service;

import com.shivansh.backend.dto.LoginRequestDto;
import com.shivansh.backend.dto.LoginResponseDto;
import com.shivansh.backend.dto.UserRequestDto;
import com.shivansh.backend.dto.UserResponseDto;

import java.util.List;
import java.util.Optional;

public interface UserService {
    UserResponseDto registerUser(UserRequestDto user);
    List<UserResponseDto> getAllUsers();
    Optional<UserResponseDto> getUserById(Long id);
    UserResponseDto updateUser(Long id, UserRequestDto user);
    void deleteUser(Long id);
    LoginResponseDto loginUser(LoginRequestDto user);
}
