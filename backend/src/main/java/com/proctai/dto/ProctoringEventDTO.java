package com.proctai.dto;
import lombok.Data;
@Data public class ProctoringEventDTO {
    private Long sessionId;
    private String eventType,detail,snapshotB64;
}
