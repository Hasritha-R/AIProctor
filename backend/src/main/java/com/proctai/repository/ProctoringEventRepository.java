package com.proctai.repository;
import com.proctai.model.ProctoringEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface ProctoringEventRepository extends JpaRepository<ProctoringEvent,Long> {
    List<ProctoringEvent> findBySessionIdOrderByOccurredAtAsc(Long sessionId);
    long countBySessionIdAndEventType(Long sessionId,String eventType);
}
