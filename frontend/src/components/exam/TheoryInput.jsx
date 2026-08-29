import { useExam } from '../../context/ExamContext.jsx'
export default function TheoryInput({qIndex}){
  const{theoryText,updateTheory}=useExam()
  const text=theoryText[qIndex]||''
  const words=text.trim()?text.trim().split(/\s+/).length:0
  return <div className="flex flex-col gap-1.5">
    <p className="text-xs text-ink-3">Write your answer below</p>
    <textarea className="textarea min-h-[140px]" placeholder="Start typing your answer here…" value={text} onChange={e=>updateTheory(qIndex,e.target.value)}/>
    <p className="text-xs text-ink-3 text-right tabular-nums">{words} words</p>
  </div>
}
