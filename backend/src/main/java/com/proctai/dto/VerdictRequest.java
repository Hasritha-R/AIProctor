package com.proctai.dto;
import lombok.Data;
@Data public class VerdictRequest {
    private Long sessionId;
    private String verdict,note;
    private Integer overrideScore;
}
