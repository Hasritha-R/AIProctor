package com.proctai.service;
import com.proctai.dto.*;
import com.proctai.model.*;
import com.proctai.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;
@Service @RequiredArgsConstructor
public class AdminService {
    private final ExamSessionRepository sessionRepo;
    private final ProctoringEventRepository eventRepo;
    private final AnswerRepository answerRepo;
    private final AdminVerdictRepository verdictRepo;
    private final UserRepository userRepo;

    public List<AdminStudentDTO> getStudentsByRisk(Long examId) {
        return sessionRepo.findByExamIdOrderByRiskScoreDesc(examId).stream().map(s->{
            var events=eventRepo.findBySessionIdOrderByOccurredAtAsc(s.getId());
            List<String> alerts=events.stream().map(e->e.getEventType()+(e.getDetail()!=null&&!e.getDetail().isEmpty()?" ("+e.getDetail()+")":""))
                .distinct().limit(5).collect(Collectors.toList());
            String snap=events.stream().filter(e->e.getSnapshotB64()!=null&&!e.getSnapshotB64().isEmpty())
                .reduce((a,b)->b).map(ProctoringEvent::getSnapshotB64).orElse("");
            return AdminStudentDTO.builder().sessionId(s.getId()).name(s.getStudent().getName())
                .roll(s.getStudent().getRollNo()).section(s.getStudent().getSection())
                .riskScore(s.getRiskScore().doubleValue()).score(s.getTotalScore())
                .currentQ(answerRepo.findBySessionId(s.getId()).size()).totalQ(10)
                .status(s.getStatus()).alerts(alerts).latestSnapshotB64(snap).build();
        }).collect(Collectors.toList());
    }

    public List<Map<String,Object>> getSessionEvents(Long sessionId) {
        return eventRepo.findBySessionIdOrderByOccurredAtAsc(sessionId).stream().map(e->{
            Map<String,Object> m=new HashMap<>();
            m.put("id",e.getId()); m.put("eventType",e.getEventType());
            m.put("detail",e.getDetail()); m.put("snapshotB64",e.getSnapshotB64());
            m.put("occurredAt",e.getOccurredAt().toString()); return m;
        }).collect(Collectors.toList());
    }

    @Transactional
    public Map<String,String> applyVerdict(VerdictRequest req, Long adminId) {
        var session=sessionRepo.findById(req.getSessionId()).orElseThrow();
        var admin=userRepo.findById(adminId).orElseThrow();
        switch(req.getVerdict()){
            case "CHEAT" -> { session.setStatus("CANCELLED"); session.setTotalScore(0); }
            case "FALSE_POSITIVE" -> session.setStatus("SUBMITTED");
            case "FORCE_SUBMIT"   -> { session.setStatus("FORCE_SUBMITTED"); session.setEndTime(LocalDateTime.now()); }
        }
        if(req.getOverrideScore()!=null&&!"CHEAT".equals(req.getVerdict())) session.setTotalScore(req.getOverrideScore());
        sessionRepo.save(session);
        verdictRepo.save(AdminVerdict.builder().session(session).admin(admin).verdict(req.getVerdict()).note(req.getNote()).overrideScore(req.getOverrideScore()).build());
        return Map.of("status","ok","verdict",req.getVerdict());
    }

    @Transactional
    public Map<String,Object> forceSubmit(Long sessionId, Long adminId) {
        var s=sessionRepo.findById(sessionId).orElseThrow();
        s.setStatus("FORCE_SUBMITTED"); s.setEndTime(LocalDateTime.now()); sessionRepo.save(s);
        return Map.of("sessionId",sessionId,"status","FORCE_SUBMITTED","score",s.getTotalScore()!=null?s.getTotalScore():0);
    }
}
