from fastapi import APIRouter
from pydantic import BaseModel
from models.question_generator import generate_questions
router = APIRouter()
class GenReq(BaseModel): subject:str="DATA_STRUCTURES"; section:str="default"; count:int=10
@router.post("/generate")
def generate(req:GenReq):
    qs=generate_questions(req.subject,req.count,req.section)
    return {"questions":qs,"count":len(qs)}
