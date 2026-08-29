from fastapi import APIRouter
from pydantic import BaseModel
from models.anomaly_model import compute_risk_score, AnomalyInput
router = APIRouter()
class RiskReq(BaseModel):
    tab_switches:int=0; mouse_exits:int=0; face_away_count:int=0; multiple_faces:int=0
    voice_detected:int=0; head_turned_count:int=0; gaze_off_count:int=0; mobile_detected:int=0; time_elapsed_pct:float=0.0
@router.post("/risk-score")
def risk(req:RiskReq):
    s=compute_risk_score(AnomalyInput(**req.dict()))
    return {"risk_score":s,"level":"HIGH" if s>=0.7 else "MEDIUM" if s>=0.4 else "LOW"}
