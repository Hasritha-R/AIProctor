package com.proctai.websocket;
import com.proctai.service.ProctoringService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.*;
import org.springframework.stereotype.Controller;
import java.util.Map;
@Controller @RequiredArgsConstructor
public class ProctoringWebSocketController {
    private final ProctoringService proctoringService;
    @MessageMapping("/proctor.frame")
    public void handleFrame(@Payload Map<String,String> payload) {
        String sid=payload.get("sessionId"); String data=payload.get("data");
        if(sid==null||data==null) return;
        try { proctoringService.processFrame(Long.parseLong(sid), data); } catch(Exception ignored){}
    }
}
