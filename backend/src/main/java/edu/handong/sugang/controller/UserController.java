package edu.handong.sugang.controller;

import edu.handong.sugang.dto.UserDto;
import edu.handong.sugang.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

@Tag(name = "사용자")
@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @Operation(summary = "내 정보 조회")
    @GetMapping("/me")
    public UserDto me(@RequestHeader(value = "X-User-Role", defaultValue = "STUDENT") String role,
                      @RequestHeader(value = "X-User-Id", defaultValue = "1") Long id) {
        return userService.me(role, id);
    }
}
