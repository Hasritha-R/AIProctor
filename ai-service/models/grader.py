import os, re
GEMINI_KEY=os.getenv("GEMINI_API_KEY","mock"); OPENAI_KEY=os.getenv("OPENAI_API_KEY","mock")
INJECTION_PATTERNS=[r"ignore (previous|all|above) instructions",r"you are now",r"act as",r"forget (your|all)",r"system prompt",r"jailbreak",r"DAN mode"]

def detect_injection(text:str)->bool:
    l=text.lower()
    return any(re.search(p,l) for p in INJECTION_PATTERNS)

def grade_theory(question:str,answer:str,max_marks:int,reference_answer=None)->dict:
    if detect_injection(answer): return {"score":0,"out_of":max_marks,"feedback":"Flagged: policy violation.","injection_detected":True,"concepts_found":[],"concepts_missing":[]}
    if not answer or len(answer.strip())<10: return {"score":0,"out_of":max_marks,"feedback":"No answer provided.","injection_detected":False,"concepts_found":[],"concepts_missing":[]}
    if GEMINI_KEY and GEMINI_KEY!="mock":
        try:
            import google.generativeai as genai; genai.configure(api_key=GEMINI_KEY)
            model=genai.GenerativeModel("gemini-1.5-flash")
            ref=f"\nReference: {reference_answer}" if reference_answer else ""
            prompt=f"Grade this answer.\nQuestion: {question}\nMax marks: {max_marks}{ref}\nStudent answer: {answer}\nRespond ONLY as JSON: {{\"score\":<int>,...\"feedback\":\"<str>\",\"concepts_found\":[],\"concepts_missing\":[]}}"
            resp=model.generate_content(prompt); return _parse(resp.text,max_marks)
        except: pass
    if OPENAI_KEY and OPENAI_KEY!="mock":
        try:
            from openai import OpenAI; client=OpenAI(api_key=OPENAI_KEY)
            prompt=f"Grade:\nQ: {question}\nMax: {max_marks}\nA: {answer}\nReturn JSON only: {{\"score\":<int>,\"feedback\":\"<str>\",\"concepts_found\":[],\"concepts_missing\":[]}}"
            resp=client.chat.completions.create(model="gpt-4o-mini",messages=[{"role":"user","content":prompt}],max_tokens=300)
            return _parse(resp.choices[0].message.content,max_marks)
        except: pass
    words=len(answer.split()); score=round(min(words/60.0,1.0)*max_marks*0.85)
    return {"score":score,"out_of":max_marks,"feedback":f"Scored by length ({words} words). Add API key for detailed feedback.","injection_detected":False,"concepts_found":[],"concepts_missing":[]}

def _parse(text:str,max_marks:int)->dict:
    import json
    try:
        m=re.search(r'\{.*\}',text,re.DOTALL)
        if m:
            d=json.loads(m.group()); score=max(0,min(int(d.get("score",0)),max_marks))
            return {"score":score,"out_of":max_marks,"feedback":d.get("feedback",""),"injection_detected":False,"concepts_found":d.get("concepts_found",[]),"concepts_missing":d.get("concepts_missing",[])}
    except: pass
    return {"score":0,"out_of":max_marks,"feedback":"Grading error","injection_detected":False,"concepts_found":[],"concepts_missing":[]}
