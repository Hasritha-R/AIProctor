package com.proctai.controller;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController
public class HealthController {
    @GetMapping("/health")
    public Map<String,String> health() { return Map.of("status","ok","service","proctai-backend","port","8081"); }
}
