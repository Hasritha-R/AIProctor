package com.proctai.service;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.*;
@Service @RequiredArgsConstructor @Slf4j
public class AiClientService {
    private final RestTemplate aiRestTemplate;

    public Map<String,Object> analyzeFrame(String b64, String sessionId) {
        try { var r = aiRestTemplate.postForObject("/ai/face/analyze", Map.of("image",b64,"session_id",sessionId), Map.class); return r!=null?r:Map.of(); }
        catch(Exception e){ log.warn("AI frame: {}",e.getMessage()); return Map.of(); }
    }
    public Map<String,Object> verifyFace(String b64, String name) {
        try { var r = aiRestTemplate.postForObject("/ai/face/verify", Map.of("image",b64,"student_name",name), Map.class); return r!=null?r:Map.of("verified",true); }
        catch(Exception e){ return Map.of("verified",true); }
    }
    public Map<String,Object> scoreTheory(String question, String answer, int maxMarks) {
        try { var r = aiRestTemplate.postForObject("/ai/score/theory", Map.of("question",question,"answer",answer,"max_marks",maxMarks), Map.class); return r!=null?r:Map.of("score",0); }
        catch(Exception e){
            int fb = answer!=null?(int)Math.min(answer.split("\\s+").length/60.0*maxMarks*0.8,maxMarks):0;
            return Map.of("score",fb,"feedback","AI unavailable - scored by length");
        }
    }
    public double computeRiskScore(Map<String,Object> features) {
        try { var r = aiRestTemplate.postForObject("/ai/anomaly/risk-score", features, Map.class); if(r!=null&&r.containsKey("risk_score")) return ((Number)r.get("risk_score")).doubleValue(); }
        catch(Exception e){ log.warn("Risk: {}",e.getMessage()); } return 0.0;
    }
}
