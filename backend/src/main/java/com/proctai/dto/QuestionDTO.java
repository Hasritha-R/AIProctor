package com.proctai.dto;
import lombok.*;
import java.util.List;
@Data @Builder
public class QuestionDTO {
    private Long id;
    private String type,text;
    private List<String> options;
    private int marks;
}
