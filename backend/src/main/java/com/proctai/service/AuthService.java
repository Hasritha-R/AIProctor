package com.proctai.service;
import com.proctai.dto.*;
import com.proctai.model.User;
import com.proctai.repository.UserRepository;
import com.proctai.security.JwtUtil;
import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
@Service @RequiredArgsConstructor
public class AuthService {
    private final AuthenticationManager authManager;
    private final UserDetailsService uds;
    private final UserRepository userRepo;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder encoder;

    public LoginResponse login(LoginRequest req) {
        authManager.authenticate(new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));
        var ud   = uds.loadUserByUsername(req.getEmail());
        var user = userRepo.findByEmail(req.getEmail()).orElseThrow();
        String token = jwtUtil.generateToken(ud, user.getRole(), user.getId());
        return new LoginResponse(token, user.getRole(), user.getName(), user.getSection(), user.getDepartment(), user.getId());
    }

    public LoginResponse register(RegisterRequest req) {
        if (userRepo.existsByEmail(req.getEmail()))
            throw new RuntimeException("Email already registered");
        var user = User.builder()
            .name(req.getName())
            .email(req.getEmail())
            .password(encoder.encode(req.getPassword()))
            .role("STUDENT")
            .section(req.getSection())
            .department(req.getDepartment())
            .rollNo(req.getRollNo())
            .createdAt(LocalDateTime.now())
            .build();
        userRepo.save(user);
        var ud    = uds.loadUserByUsername(user.getEmail());
        String token = jwtUtil.generateToken(ud, "STUDENT", user.getId());
        return new LoginResponse(token, "STUDENT", user.getName(), user.getSection(), user.getDepartment(), user.getId());
    }
}
