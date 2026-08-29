import numpy as np
from sklearn.ensemble import IsolationForest
import joblib, os
from dataclasses import dataclass

@dataclass
class AnomalyInput:
    tab_switches:int=0; mouse_exits:int=0; face_away_count:int=0; multiple_faces:int=0
    voice_detected:int=0; head_turned_count:int=0; gaze_off_count:int=0; mobile_detected:int=0; time_elapsed_pct:float=0.0

MODEL_PATH = os.path.join(os.path.dirname(__file__), "anomaly_model.pkl")

def _build():
    rng=np.random.default_rng(42)
    normal=np.hstack([rng.integers([[0]*8],[[2,3,1,0,0,1,2,0]],size=(800,8)),rng.uniform(0,1,(800,1))])
    abnormal=np.hstack([rng.integers([[3,5,3,1,1,3,4,1]],[[10,15,10,4,5,10,15,2]],size=(200,8)),rng.uniform(0,1,(200,1))])
    m=IsolationForest(n_estimators=200,contamination=0.2,random_state=42)
    m.fit(np.vstack([normal,abnormal])); joblib.dump(m,MODEL_PATH); return m

_model=None
def compute_risk_score(inp: AnomalyInput) -> float:
    global _model
    if _model is None: _model=joblib.load(MODEL_PATH) if os.path.exists(MODEL_PATH) else _build()
    f=np.array([[inp.tab_switches,inp.mouse_exits,inp.face_away_count,inp.multiple_faces,inp.voice_detected,inp.head_turned_count,inp.gaze_off_count,inp.mobile_detected,inp.time_elapsed_pct]])
    return round(float(np.clip((-_model.decision_function(f)[0]+0.2)/0.8,0.0,1.0)),3)
