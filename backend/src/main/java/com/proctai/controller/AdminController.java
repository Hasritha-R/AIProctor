package com.proctai.controller;
import com.proctai.dto.*;
import com.proctai.security.JwtUtil;
import com.proctai.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/admin") @RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {
    private final AdminService adminService;
    private final JwtUtil jwtUtil;
    @GetMapping("/students")
    public ResponseEntity<List<AdminStudentDTO>> students(@RequestParam Long examId) {
        return ResponseEntity.ok(adminService.getStudentsByRisk(examId));
    }
    @GetMapping("/student/{sessionId}/events")
    public ResponseEntity<List<Map<String,Object>>> events(@PathVariable Long sessionId) {
        return ResponseEntity.ok(adminService.getSessionEvents(sessionId));
    }
    @PostMapping("/verdict")
    public ResponseEntity<Map<String,String>> verdict(@RequestBody VerdictRequest req, @RequestHeader("Authorization") String bearer) {
        return ResponseEntity.ok(adminService.applyVerdict(req, jwtUtil.extractUserId(bearer.substring(7))));
    }
    @PostMapping("/force-submit/{sessionId}")
    public ResponseEntity<Map<String,Object>> force(@PathVariable Long sessionId, @RequestHeader("Authorization") String bearer) {
        return ResponseEntity.ok(adminService.forceSubmit(sessionId, jwtUtil.extractUserId(bearer.substring(7))));
    }
}
