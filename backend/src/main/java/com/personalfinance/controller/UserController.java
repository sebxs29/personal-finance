package com.personalfinance.controller;

import com.google.firebase.auth.FirebaseToken;
import com.personalfinance.dto.UserResponse;
import com.personalfinance.entity.User;
import com.personalfinance.service.UserService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // EL USUARIO SALE DEL TOKEN VERIFICADO
    @PostMapping("/sync")
    public UserResponse sync(@AuthenticationPrincipal FirebaseToken token) {
        User user = userService.sync(token);
        return new UserResponse(user.getId(), user.getEmail(), user.getDisplayName());
    }
}
