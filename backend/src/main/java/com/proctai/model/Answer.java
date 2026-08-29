package com.proctai.model;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
@Entity @Table(name="answers") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Answer {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="session_id",nullable=false) private ExamSession session;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="question_id",nullable=false) private Question question;
    private Integer mcqSelected;
    @Column(columnDefinition="TEXT") private String theoryText;
    private Integer score;
    private LocalDateTime submittedAt=LocalDateTime.now();
}
