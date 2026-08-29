from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
from models.grader import grade_theory
router = APIRouter()
class GradeReq(BaseModel): question:str; answer:str; max_marks:int; reference_answer:Optional[str]=None
@router.post("/theory")
def score(req:GradeReq): return grade_theory(req.question,req.answer,req.max_marks,req.reference_answer)
