import { createContext, useState, useContext } from 'react'
const ExamContext = createContext(null)
export function ExamProvider({ children }) {
  const [answers,setAnswers]=useState({})
  const [theoryText,setTheoryText]=useState({})
  const [flagged,setFlagged]=useState(new Set())
  const [current,setCurrent]=useState(0)
  function selectMCQ(qi,oi){setAnswers(a=>({...a,[qi]:oi}))}
  function updateTheory(qi,t){setTheoryText(a=>({...a,[qi]:t}))}
  function toggleFlag(qi){setFlagged(f=>{const n=new Set(f);n.has(qi)?n.delete(qi):n.add(qi);return n})}
  function getStatus(qi,questions){
    if(qi===current)return'current'
    if(flagged.has(qi))return'flagged'
    const q=questions?.[qi];if(!q)return'unvisited'
    if(q.type==='MCQ'&&answers[qi]!==undefined)return'answered'
    if(q.type==='THEORY'&&theoryText[qi]?.trim())return'answered'
    return'unvisited'
  }
  return <ExamContext.Provider value={{answers,theoryText,flagged,current,setCurrent,selectMCQ,updateTheory,toggleFlag,getStatus}}>{children}</ExamContext.Provider>
}
export function useExam(){return useContext(ExamContext)}
