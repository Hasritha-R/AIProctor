import { useExam } from '../../context/ExamContext.jsx'
const KEYS=['A','B','C','D']
export default function MCQOptions({question,qIndex}){
  const{answers,selectMCQ}=useExam()
  const selected=answers[qIndex]
  return <div className="flex flex-col gap-2">
    {question.options.map((opt,i)=>{
      const isSel=selected===i
      return <button key={i} onClick={()=>selectMCQ(qIndex,i)} className={`flex items-start gap-3 px-4 py-3 rounded-xl border text-left text-sm transition-all w-full ${isSel?'bg-blue-50 border-blue-300 text-blue-800 shadow-sm':'bg-white border-border text-ink hover:bg-surface hover:border-border-2'}`}>
        <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 ${isSel?'border-blue-400 text-blue-700 bg-blue-100':'border-border-2 text-ink-3'}`}>{KEYS[i]}</span>
        <span className="leading-relaxed">{opt}</span>
      </button>
    })}
  </div>
}
