package com.proctai.repository;
import com.proctai.model.ExamSession;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
public interface ExamSessionRepository extends JpaRepository<ExamSession,Long> {
    List<ExamSession> findByExamIdOrderByRiskScoreDesc(Long examId);
    Optional<ExamSession> findByStudentIdAndExamIdAndStatus(Long sId,Long eId,String status);
}
