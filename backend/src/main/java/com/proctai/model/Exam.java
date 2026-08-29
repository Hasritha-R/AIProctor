package com.proctai.model;
import jakarta.persistence.*;
import lombok.*;
@Entity @Table(name="exams") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Exam {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String title;
    @Column(nullable=false) private String subject;
    private String section, department;
    @Column(nullable=false) private int durationMinutes;
}
