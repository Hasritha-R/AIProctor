package com.proctai.service;
import com.proctai.dto.*;
import com.proctai.model.*;
import com.proctai.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
import java.util.stream.Collectors;
@Service @RequiredArgsConstructor
public class ExamService {
    private final QuestionRepository questionRepo;
    private final ExamRepository examRepo;
    private final ExamSessionRepository sessionRepo;
    private final UserRepository userRepo;

    public List<ExamDTO> getExamsForStudent(Long studentId) {
        var user = userRepo.findById(studentId).orElseThrow();
        List<Exam> exams = user.getSection()!=null ? examRepo.findBySection(user.getSection()) : examRepo.findAll();
        return exams.stream().map(e->ExamDTO.builder().id(e.getId()).title(e.getTitle()).subject(e.getSubject())
            .section(e.getSection()).department(e.getDepartment()).durationMinutes(e.getDurationMinutes()).build())
            .collect(Collectors.toList());
    }

    @Transactional
    public Map<String,Object> startExam(Long examId, Long studentId) {
        var session = sessionRepo.findByStudentIdAndExamIdAndStatus(studentId,examId,"ACTIVE").orElseGet(()->{
            var exam=examRepo.findById(examId).orElseThrow();
            var student=userRepo.findById(studentId).orElseThrow();
            return sessionRepo.save(ExamSession.builder().exam(exam).student(student).status("ACTIVE").build());
        });
        List<Question> qs = questionRepo.findRandomByExamId(examId, 10);
        if(qs.isEmpty()) qs = questionRepo.findByExamId(examId);
        List<QuestionDTO> dtos = qs.stream().map(this::toDTO).collect(Collectors.toList());
        return Map.of("sessionId",session.getId(),"questions",dtos,
            "durationMinutes",session.getExam().getDurationMinutes(),
            "examTitle",session.getExam().getTitle());
    }

    public void saveFaceReference(Long sessionId, String snap) {
        sessionRepo.findById(sessionId).ifPresent(s->{ s.setFaceReference(snap); sessionRepo.save(s); });
    }

    private QuestionDTO toDTO(Question q) {
        List<String> opts = "MCQ".equals(q.getType()) ? List.of(q.getOptionA(),q.getOptionB(),q.getOptionC(),q.getOptionD()) : null;
        return QuestionDTO.builder().id(q.getId()).type(q.getType()).text(q.getText()).options(opts).marks(q.getMarks()).build();
    }
}
