package com.proctai.dto;
import lombok.*;
@Data @Builder
public class ExamDTO {
    private Long id;
    private String title,subject,section,department;
    private int durationMinutes;
}
