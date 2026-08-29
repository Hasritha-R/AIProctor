package com.proctai.model;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
@Entity @Table(name="exam_sessions") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ExamSession {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="student_id",nullable=false) private User student;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="exam_id",nullable=false) private Exam exam;
    @Column(nullable=false) private LocalDateTime startTime=LocalDateTime.now();
    private LocalDateTime endTime;
    @Column(nullable=false,length=20) private String status="ACTIVE";
    @Column(nullable=false,precision=4,scale=2) private BigDecimal riskScore=BigDecimal.ZERO;
    private Integer totalScore,outOf;
    @Column(nullable=false) private int tabSwitches=0;
    @Column(nullable=false) private int mouseExits=0;
    @Column(columnDefinition="LONGTEXT") private String faceReference;
}
