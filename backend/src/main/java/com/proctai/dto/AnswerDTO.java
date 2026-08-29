package com.proctai.dto;
import lombok.Data;
@Data public class AnswerDTO {
    private Long questionId;
    private Integer mcqSelected;
    private String theoryText;
}
