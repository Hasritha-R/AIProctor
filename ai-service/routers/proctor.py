from fastapi import APIRouter
from pydantic import BaseModel
import base64, tempfile, os
router = APIRouter()
WHISPER_MODEL=None
def _load_whisper():
    global WHISPER_MODEL
    if WHISPER_MODEL is None:
        try: import whisper; WHISPER_MODEL=whisper.load_model("tiny")
        except: WHISPER_MODEL="unavailable"
    return WHISPER_MODEL
class AudioReq(BaseModel): audio_b64:str; session_id:str
@router.post("/detect-speech")
def detect_speech(req:AudioReq):
    model=_load_whisper()
    if model=="unavailable": return {"speech_detected":False,"transcript":"","session_id":req.session_id}
    try:
        data=base64.b64decode(req.audio_b64)
        with tempfile.NamedTemporaryFile(suffix=".wav",delete=False) as f: f.write(data); tmp=f.name
        result=model.transcribe(tmp,language="en",fp16=False); os.unlink(tmp)
        transcript=result.get("text","").strip()
        return {"speech_detected":len(transcript)>2,"transcript":transcript,"session_id":req.session_id,"alert":"VOICE_DETECTED" if len(transcript)>2 else None}
    except Exception as e: return {"speech_detected":False,"transcript":"","session_id":req.session_id}
