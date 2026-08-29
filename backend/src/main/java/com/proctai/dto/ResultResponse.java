package com.proctai.dto;
import lombok.*;
import java.util.List;
@Data @Builder
public class ResultResponse {
    private String studentName,timeTaken,status;
    private int totalScore,outOf,answeredCount,totalQuestions;
    private List<MCQResult> mcqResults;
    private List<TheoryResult> theoryScores;
    @Data @Builder public static class MCQResult { private int qNum,marks; private String selected; private boolean correct; }
    @Data @Builder public static class TheoryResult { private int qNum,score,outOf; private String label,feedback; }
}
