package com.proctai.dto;
import lombok.*;
import java.util.List;
@Data @Builder
public class AdminStudentDTO {
    private Long sessionId;
    private String name,roll,section,status,latestSnapshotB64;
    private double riskScore;
    private Integer score;
    private int currentQ,totalQ;
    private List<String> alerts;
}
