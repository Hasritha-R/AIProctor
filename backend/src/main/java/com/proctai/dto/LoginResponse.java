package com.proctai.dto;
import lombok.*;
@Data @AllArgsConstructor
public class LoginResponse {
    private String token,role,name,section,department;
    private Long userId;
}
