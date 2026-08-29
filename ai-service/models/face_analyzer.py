import cv2, mediapipe as mp, numpy as np, base64
from dataclasses import dataclass, field
from typing import List, Optional

@dataclass
class FaceAnalysisResult:
    face_count: int = 0
    head_pose: Optional[dict] = None
    gaze_direction: str = "UNKNOWN"
    looking_away: bool = False
    mobile_detected: bool = False
    alerts: List[str] = field(default_factory=list)
    snapshot_b64: Optional[str] = None

class FaceAnalyzer:
    MODEL_POINTS = np.array([(0.,0.,0.),(0.,-330.,-65.),(-225.,170.,-135.),(225.,170.,-135.),(-150.,-150.,-125.),(150.,-150.,-125.)], dtype=np.float64)

    def __init__(self):
        self.mp_face_mesh = mp.solutions.face_mesh
        self.face_mesh = self.mp_face_mesh.FaceMesh(max_num_faces=4, refine_landmarks=True, min_detection_confidence=0.5, min_tracking_confidence=0.5)
        self.mp_drawing = mp.solutions.drawing_utils

    def decode_frame(self, b64: str):
        try:
            if "," in b64: b64 = b64.split(",")[1]
            arr = np.frombuffer(base64.b64decode(b64), np.uint8)
            return cv2.imdecode(arr, cv2.IMREAD_COLOR)
        except: return None

    def analyze(self, b64: str) -> FaceAnalysisResult:
        result = FaceAnalysisResult()
        frame = self.decode_frame(b64)
        if frame is None: result.alerts.append("FRAME_DECODE_ERROR"); return result
        h, w = frame.shape[:2]
        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        mp_result = self.face_mesh.process(rgb)
        annotated = frame.copy()
        if not mp_result.multi_face_landmarks:
            result.alerts.append("NO_FACE"); result.snapshot_b64 = self._encode(annotated); return result
        result.face_count = len(mp_result.multi_face_landmarks)
        if result.face_count > 1:
            result.alerts.append("MULTIPLE_FACES")
            for i, lms in enumerate(mp_result.multi_face_landmarks):
                xs=[l.x*w for l in lms.landmark]; ys=[l.y*h for l in lms.landmark]
                color=(0,0,255) if i==0 else (0,165,255)
                cv2.rectangle(annotated,(int(min(xs)),int(min(ys))),(int(max(xs)),int(max(ys))),color,2)
                cv2.putText(annotated,"Student" if i==0 else f"Unknown {i}",(int(min(xs)),int(min(ys))-8),cv2.FONT_HERSHEY_SIMPLEX,0.5,color,1)
        primary = mp_result.multi_face_landmarks[0]; lm = primary.landmark
        pose = self._head_pose(lm, w, h); result.head_pose = pose
        if pose:
            yaw, pitch = pose["yaw"], pose["pitch"]
            if abs(yaw) > 25:
                d = "LEFT" if yaw < 0 else "RIGHT"; result.gaze_direction = d; result.looking_away = True; result.alerts.append(f"HEAD_TURNED_{d}")
            elif pitch < -20: result.gaze_direction="DOWN"; result.looking_away=True; result.alerts.append("HEAD_DOWN")
            elif pitch > 20:  result.gaze_direction="UP";   result.looking_away=True; result.alerts.append("HEAD_UP")
            else: result.gaze_direction = "FORWARD"
        gaze = self._gaze(lm, w, h)
        if gaze and gaze != "FORWARD": result.gaze_direction=gaze; result.looking_away=True; result.alerts.append(f"GAZE_{gaze}")
        if self._mobile(frame, lm, w, h): result.mobile_detected=True; result.alerts.append("MOBILE_DETECTED")
        cv2.putText(annotated,f"Gaze:{result.gaze_direction}",(10,25),cv2.FONT_HERSHEY_SIMPLEX,0.6,(0,200,0),2)
        if result.alerts: cv2.putText(annotated," | ".join(result.alerts),(10,50),cv2.FONT_HERSHEY_SIMPLEX,0.45,(0,0,255),1)
        result.snapshot_b64 = self._encode(annotated); return result

    def _head_pose(self, lm, w, h):
        try:
            INDICES=[1,152,263,33,287,57]
            ip=np.array([(lm[i].x*w,lm[i].y*h) for i in INDICES],dtype=np.float64)
            focal=w; cm=np.array([[focal,0,w/2],[0,focal,h/2],[0,0,1]],dtype=np.float64)
            ok,rvec,_=cv2.solvePnP(self.MODEL_POINTS,ip,cm,np.zeros((4,1)),flags=cv2.SOLVEPNP_ITERATIVE)
            if not ok: return None
            rmat,_=cv2.Rodrigues(rvec); angles=cv2.decomposeProjectionMatrix(np.hstack([rmat,np.zeros((3,1))]))[6]
            return {"pitch":float(angles[0]),"yaw":float(angles[1]),"roll":float(angles[2])}
        except: return None

    def _gaze(self, lm, w, h):
        try:
            li=np.array([lm[33].x*w,lm[33].y*h]); lo=np.array([lm[133].x*w,lm[133].y*h]); iris_l=np.array([lm[468].x*w,lm[468].y*h])
            ri=np.array([lm[362].x*w,lm[362].y*h]); ro=np.array([lm[263].x*w,lm[263].y*h]); iris_r=np.array([lm[473].x*w,lm[473].y*h])
            lr=(iris_l[0]-li[0])/(lo[0]-li[0]+1e-6); rr=(iris_r[0]-ri[0])/(ro[0]-ri[0]+1e-6)
            avg=(lr+rr)/2
            if avg<0.35: return "LEFT"
            if avg>0.65: return "RIGHT"
            return "FORWARD"
        except: return None

    def _mobile(self, frame, lm, w, h):
        try:
            gray=cv2.cvtColor(frame,cv2.COLOR_BGR2GRAY); blurred=cv2.GaussianBlur(gray,(5,5),0)
            edges=cv2.Canny(blurred,50,150); contours,_=cv2.findContours(edges,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
            for cnt in contours:
                area=cv2.contourArea(cnt)
                if area<3000: continue
                x,y,cw,ch=cv2.boundingRect(cnt); aspect=cw/(ch+1e-6)
                if 0.35<aspect<0.75 and area>5000:
                    nx,ny=lm[1].x*w,lm[1].y*h
                    if not(x<nx<x+cw and y<ny<y+ch): return True
            return False
        except: return False

    def _encode(self, frame) -> str:
        _,buf=cv2.imencode(".jpg",frame,[cv2.IMWRITE_JPEG_QUALITY,60])
        return base64.b64encode(buf).decode("utf-8")

_analyzer = None
def get_analyzer() -> FaceAnalyzer:
    global _analyzer
    if _analyzer is None: _analyzer = FaceAnalyzer()
    return _analyzer
