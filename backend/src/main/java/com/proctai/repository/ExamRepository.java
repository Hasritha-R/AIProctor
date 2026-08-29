package com.proctai.repository;
import com.proctai.model.Exam;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface ExamRepository extends JpaRepository<Exam,Long> {
    List<Exam> findBySection(String section);
}
