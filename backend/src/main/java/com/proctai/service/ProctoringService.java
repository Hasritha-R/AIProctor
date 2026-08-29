package com.proctai.service;
import com.proctai.model.*;
import com.proctai.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.*;
@Service @RequiredArgsConstructor @Slf4j
public class ProctoringService {
    private final ProctoringEventRepository eventRepo;
    private final ExamSessionRepository sessionRepo;
    private final AiClientService aiClient;
    private final SimpMessagingTemplate messaging;

    @Async
    public void processFrame(Long sessionId, String b64) {
        var sessionOpt=sessionRepo.findById(sessionId); if(sessionOpt.isEmpty()) return;
        var session=sessionOpt.get();
        var analysis=aiClient.analyzeFrame(b64,sessionId.toString()); if(analysis.isEmpty()) return;
        List<String> alerts=(List<String>)analysis.getOrDefault("alerts",List.of());
        String snap=(String)analysis.getOrDefault("snapshot_b64","");
        for(String alert:alerts) {
            eventRepo.save(ProctoringEvent.builder().session(session).eventType(alert)
                .detail(alert.contains("FACE")?"faces:"+analysis.getOrDefault("face_count",1):"")
                .snapshotB64(snap).build());
        }
        if(!alerts.isEmpty()) {
            recomputeRisk(session);
            messaging.convertAndSend("/topic/proctor-alerts", Map.of(
                "sessionId",sessionId,"studentName",session.getStudent().getName(),
                "alerts",alerts,"riskScore",session.getRiskScore(),"snapshotB64",snap,
                "timestamp",System.currentTimeMillis()));
        }
    }

    public void logBehaviorEvent(Long sessionId, String eventType, String detail) {
        sessionRepo.findById(sessionId).ifPresent(s->{
            eventRepo.save(ProctoringEvent.builder().session(s).eventType(eventType).detail(detail).build());
            if("TAB_SWITCH".equals(eventType)){ s.setTabSwitches(s.getTabSwitches()+1); sessionRepo.save(s); recomputeRisk(s);
                messaging.convertAndSend("/topic/proctor-alerts",Map.of("sessionId",sessionId,"studentName",s.getStudent().getName(),"alerts",List.of("TAB_SWITCH"),"riskScore",s.getRiskScore())); }
            else if("MOUSE_EXIT".equals(eventType)){ s.setMouseExits(s.getMouseExits()+1); sessionRepo.save(s); }
        });
    }

    private void recomputeRisk(ExamSession s) {
        long fa=eventRepo.countBySessionIdAndEventType(s.getId(),"FACE_AWAY");
        long mf=eventRepo.countBySessionIdAndEventType(s.getId(),"MULTIPLE_FACES");
        long vo=eventRepo.countBySessionIdAndEventType(s.getId(),"VOICE_DETECTED");
        long ht=eventRepo.countBySessionIdAndEventType(s.getId(),"HEAD_TURNED_LEFT")+eventRepo.countBySessionIdAndEventType(s.getId(),"HEAD_TURNED_RIGHT");
        long go=eventRepo.countBySessionIdAndEventType(s.getId(),"GAZE_LEFT")+eventRepo.countBySessionIdAndEventType(s.getId(),"GAZE_RIGHT");
        long mb=eventRepo.countBySessionIdAndEventType(s.getId(),"MOBILE_DETECTED");
        double score=aiClient.computeRiskScore(Map.of("tab_switches",s.getTabSwitches(),"mouse_exits",s.getMouseExits(),
            "face_away_count",(int)fa,"multiple_faces",(int)mf,"voice_detected",(int)vo,
            "head_turned_count",(int)ht,"gaze_off_count",(int)go,"mobile_detected",(int)mb,"time_elapsed_pct",0.5));
        s.setRiskScore(BigDecimal.valueOf(score)); sessionRepo.save(s);
    }
}
