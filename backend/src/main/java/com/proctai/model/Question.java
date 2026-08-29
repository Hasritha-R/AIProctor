package com.proctai.model;
import jakarta.persistence.*;
import lombok.*;
@Entity @Table(name="questions") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Question {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="exam_id",nullable=false) private Exam exam;
    @Column(nullable=false,length=10) private String type;
    @Column(nullable=false,columnDefinition="TEXT") private String text;
    private String optionA,optionB,optionC,optionD;
    private Integer correctIndex;
    @Column(nullable=false) private int marks;
}
