package com.proctai.controller;
import com.proctai.dto.*;
import com.proctai.security.JwtUtil;
import com.proctai.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/exam") @RequiredArgsConstructor
public class ExamController {
    private final ExamService examService;
    private final ScoringService scoringService;
    private final JwtUtil jwtUtil;

    @GetMapping("/list")
    public ResponseEntity<List<ExamDTO>> list(@RequestHeader("Authorization") String bearer) {
        return ResponseEntity.ok(examService.getExamsForStudent(jwtUtil.extractUserId(bearer.substring(7))));
    }
    @PostMapping("/{examId}/start")
    public ResponseEntity<Map<String,Object>> start(@PathVariable Long examId, @RequestHeader("Authorization") String bearer) {
        return ResponseEntity.ok(examService.startExam(examId, jwtUtil.extractUserId(bearer.substring(7))));
    }
    @PostMapping("/{examId}/submit")
    public ResponseEntity<ResultResponse> submit(@PathVariable Long examId, @RequestBody SubmitRequest req) {
        return ResponseEntity.ok(scoringService.scoreAndSubmit(examId, req));
    }
    @PostMapping("/save-face")
    public ResponseEntity<Map<String,String>> saveFace(@RequestBody Map<String,Object> body) {
        examService.saveFaceReference(Long.valueOf(body.get("sessionId").toString()), (String)body.get("snapshotB64"));
        return ResponseEntity.ok(Map.of("status","ok"));
    }
}
