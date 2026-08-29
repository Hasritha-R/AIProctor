package com.proctai.controller;
import com.proctai.dto.ResultResponse;
import com.proctai.service.ScoringService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/result") @RequiredArgsConstructor
public class ResultController {
    private final ScoringService scoringService;
    @GetMapping("/{sessionId}")
    public ResponseEntity<ResultResponse> get(@PathVariable Long sessionId) {
        return ResponseEntity.ok(scoringService.getResult(sessionId));
    }
}
