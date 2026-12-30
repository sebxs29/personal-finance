package com.personalfinance.dto;

// LO QUE DEVOLVEMOS AL FRONTEND
public record UserResponse(Long id, String email, String displayName) {
}
