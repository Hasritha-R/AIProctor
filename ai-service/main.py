from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from routers import face, proctor, score, questions, anomaly

load_dotenv()
app = FastAPI(title="ProctorAI Service", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
app.include_router(face.router,      prefix="/ai/face",      tags=["Face"])
app.include_router(proctor.router,   prefix="/ai/proctor",   tags=["Proctor"])
app.include_router(score.router,     prefix="/ai/score",     tags=["Score"])
app.include_router(questions.router, prefix="/ai/questions", tags=["Questions"])
app.include_router(anomaly.router,   prefix="/ai/anomaly",   tags=["Anomaly"])

@app.get("/health")
def health(): return {"status": "ok", "service": "proctai-ai"}
