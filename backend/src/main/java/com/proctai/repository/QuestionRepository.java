package com.proctai.repository;
import com.proctai.model.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
public interface QuestionRepository extends JpaRepository<Question,Long> {
    List<Question> findByExamId(Long examId);
    @Query(value="SELECT * FROM questions WHERE exam_id=:examId ORDER BY RAND() LIMIT :n",nativeQuery=true)
    List<Question> findRandomByExamId(@Param("examId") Long examId, @Param("n") int n);
}
