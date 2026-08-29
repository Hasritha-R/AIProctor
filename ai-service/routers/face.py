from fastapi import APIRouter
from pydantic import BaseModel
from models.face_analyzer import get_analyzer
router = APIRouter()
class FaceReq(BaseModel): image:str; student_name:str=""
class FrameReq(BaseModel): image:str; session_id:str

@router.post("/verify")
def verify(req:FaceReq):
    r=get_analyzer().analyze(req.image)
    if r.face_count==0: return {"verified":False,"face_count":0,"snapshot_b64":r.snapshot_b64 or "","message":"No face detected. Look at the camera."}
    if r.face_count>1: return {"verified":False,"face_count":r.face_count,"snapshot_b64":r.snapshot_b64 or "","message":f"{r.face_count} faces detected. Only one allowed."}
    return {"verified":True,"face_count":1,"snapshot_b64":r.snapshot_b64 or "","message":f"Verified: {req.student_name}"}

@router.post("/analyze")
def analyze(req:FrameReq):
    r=get_analyzer().analyze(req.image)
    return {"session_id":req.session_id,"face_count":r.face_count,"head_pose":r.head_pose,"gaze_direction":r.gaze_direction,"looking_away":r.looking_away,"mobile_detected":r.mobile_detected,"alerts":r.alerts,"snapshot_b64":r.snapshot_b64 or ""}
