package com.proctai.dto;
import lombok.Data;
import java.util.List;
@Data public class SubmitRequest {
    private Long sessionId;
    private List<AnswerDTO> answers;
    private int tabSwitches,mouseExits;
}
