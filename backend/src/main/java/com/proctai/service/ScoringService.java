package com.proctai.service;
import com.proctai.dto.*;
import com.proctai.model.*;
import com.proctai.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.*;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;
@Service @RequiredArgsConstructor
public class ScoringService {
    private final AnswerRepository answerRepo;
    private final QuestionRepository questionRepo;
    private final ExamSessionRepository sessionRepo;
    private final AiClientService aiClient;

    @Transactional
    public ResultResponse scoreAndSubmit(Long examId, SubmitRequest req) {
        var session = sessionRepo.findById(req.getSessionId()).orElseThrow();
        session.setStatus("SUBMITTED"); session.setEndTime(LocalDateTime.now());
        session.setTabSwitches(req.getTabSwitches()); session.setMouseExits(req.getMouseExits());
        int total=0,outOf=0;
        List<ResultResponse.MCQResult> mcqR = new ArrayList<>();
        List<ResultResponse.TheoryResult> thR = new ArrayList<>();
        String[] opts={"A","B","C","D"};
        for(AnswerDTO ans : req.getAnswers()) {
            var q = questionRepo.findById(ans.getQuestionId()).orElse(null);
            if(q==null) continue; outOf+=q.getMarks();
            var saved=Answer.builder().session(session).question(q).mcqSelected(ans.getMcqSelected()).theoryText(ans.getTheoryText()).build();
            if("MCQ".equals(q.getType())) {
                boolean ok=ans.getMcqSelected()!=null&&ans.getMcqSelected().equals(q.getCorrectIndex());
                int sc=ok?q.getMarks():0; total+=sc; saved.setScore(sc);
                mcqR.add(ResultResponse.MCQResult.builder().qNum(mcqR.size()+1)
                    .selected(ans.getMcqSelected()!=null?opts[ans.getMcqSelected()]:"—").correct(ok).marks(q.getMarks()).build());
            } else {
                var g=aiClient.scoreTheory(q.getText(),ans.getTheoryText()!=null?ans.getTheoryText():"",q.getMarks());
                int sc=((Number)g.getOrDefault("score",0)).intValue(); total+=sc; saved.setScore(sc);
                thR.add(ResultResponse.TheoryResult.builder().qNum(thR.size()+1)
                    .label(q.getText().length()>50?q.getText().substring(0,50)+"…":q.getText())
                    .score(sc).outOf(q.getMarks()).feedback((String)g.getOrDefault("feedback","")).build());
            }
            answerRepo.save(saved);
        }
        session.setTotalScore(total); session.setOutOf(outOf); sessionRepo.save(session);
        long mins=ChronoUnit.MINUTES.between(session.getStartTime(),session.getEndTime());
        return ResultResponse.builder().studentName(session.getStudent().getName())
            .totalScore(total).outOf(outOf).answeredCount(req.getAnswers().size())
            .totalQuestions(req.getAnswers().size()).timeTaken(mins>60?(mins/60)+"h "+(mins%60)+"m":mins+"m")
            .status("SUBMITTED").mcqResults(mcqR).theoryScores(thR).build();
    }

    public ResultResponse getResult(Long sessionId) {
        var session=sessionRepo.findById(sessionId).orElseThrow();
        var answers=answerRepo.findBySessionId(sessionId);
        List<ResultResponse.MCQResult> mcqR=new ArrayList<>();
        List<ResultResponse.TheoryResult> thR=new ArrayList<>();
        String[] opts={"A","B","C","D"}; int idx=1;
        for(Answer a:answers) {
            if("MCQ".equals(a.getQuestion().getType()))
                mcqR.add(ResultResponse.MCQResult.builder().qNum(idx++).selected(a.getMcqSelected()!=null?opts[a.getMcqSelected()]:"—")
                    .correct(a.getScore()!=null&&a.getScore()>0).marks(a.getQuestion().getMarks()).build());
            else thR.add(ResultResponse.TheoryResult.builder().qNum(idx++).label(a.getQuestion().getText().substring(0,Math.min(50,a.getQuestion().getText().length()))+"…")
                    .score(a.getScore()!=null?a.getScore():0).outOf(a.getQuestion().getMarks()).feedback("").build());
        }
        long mins=session.getEndTime()!=null?ChronoUnit.MINUTES.between(session.getStartTime(),session.getEndTime()):0;
        return ResultResponse.builder().studentName(session.getStudent().getName())
            .totalScore(session.getTotalScore()!=null?session.getTotalScore():0)
            .outOf(session.getOutOf()!=null?session.getOutOf():100)
            .answeredCount(answers.size()).totalQuestions(answers.size())
            .timeTaken(mins>60?(mins/60)+"h "+(mins%60)+"m":mins+"m").status(session.getStatus())
            .mcqResults(mcqR).theoryScores(thR).build();
    }
}
