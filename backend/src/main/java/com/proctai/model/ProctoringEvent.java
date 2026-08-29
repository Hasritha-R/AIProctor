package com.proctai.model;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
@Entity @Table(name="proctoring_events") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ProctoringEvent {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="session_id",nullable=false) private ExamSession session;
    @Column(nullable=false,length=30) private String eventType;
    private String detail;
    @Column(columnDefinition="LONGTEXT") private String snapshotB64;
    @Column(nullable=false) private LocalDateTime occurredAt=LocalDateTime.now();
}
