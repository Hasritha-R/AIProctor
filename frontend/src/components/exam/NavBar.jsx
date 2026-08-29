import { useExam } from '../../context/ExamContext.jsx'
export default function NavBar({questions,onSubmit}){
  const{current,setCurrent,flagged,toggleFlag}=useExam()
  const isFirst=current===0, isLast=current===questions.length-1
  const isFlagged=flagged.has(current)
  return <div className="flex items-center gap-2 pt-4 border-t border-border mt-auto">
    <button className="btn" onClick={()=>setCurrent(c=>c-1)} disabled={isFirst}>← Previous</button>
    <button className={`btn-flag ${isFlagged?'bg-amber-50':''}`} onClick={()=>toggleFlag(current)}>{isFlagged?'⚑ Unflag':'⚐ Flag'}</button>
    <div className="flex-1"/>
    {!isLast?<button className="btn" onClick={()=>setCurrent(c=>c+1)}>Next →</button>
      :<button className="btn-success" onClick={onSubmit}>✓ Submit exam</button>}
  </div>
}
