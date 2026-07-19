package com.shivansh.backend.dto.response;

public class LoginResponseDto {
    private String token;
    private String message;
    private Long userId;
    private String userName;
    private String role;

    public LoginResponseDto() {}

    public LoginResponseDto(String token, String message) {
        this.token = token;
        this.message = message;
    }

    public LoginResponseDto(String token, String message, Long userId, String userName) {
        this.token = token;
        this.message = message;
        this.userId = userId;
        this.userName = userName;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
}