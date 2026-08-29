package com.proctai.model;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
@Entity @Table(name="admin_verdicts") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AdminVerdict {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @OneToOne(fetch=FetchType.LAZY) @JoinColumn(name="session_id",nullable=false,unique=true) private ExamSession session;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="admin_id",nullable=false) private User admin;
    @Column(nullable=false,length=20) private String verdict;
    @Column(columnDefinition="TEXT") private String note;
    private Integer overrideScore;
    private LocalDateTime createdAt=LocalDateTime.now();
}
