package com.proctai.controller;
import com.proctai.dto.ProctoringEventDTO;
import com.proctai.service.ProctoringService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController @RequestMapping("/api/proctor") @RequiredArgsConstructor
public class ProctoringController {
    private final ProctoringService proctoringService;
    @PostMapping("/event")
    public ResponseEntity<Map<String,String>> event(@RequestBody ProctoringEventDTO dto) {
        proctoringService.logBehaviorEvent(dto.getSessionId(), dto.getEventType(), dto.getDetail());
        return ResponseEntity.ok(Map.of("status","ok"));
    }
}
