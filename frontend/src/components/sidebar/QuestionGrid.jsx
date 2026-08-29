import { useExam } from '../../context/ExamContext.jsx'
const CLS={current:'bg-blue-50 text-blue-700 border-blue-200',answered:'bg-green-50 text-green-700 border-green-200',flagged:'bg-amber-50 text-amber-700 border-amber-200',unvisited:'bg-white text-ink-3 border-border-2'}
export default function QuestionGrid({questions}){
  const{current,setCurrent,getStatus}=useExam()
  const answered=questions.filter((_,i)=>getStatus(i,questions)==='answered').length
  return <div>
    <p className="section-label">Questions</p>
    <div className="w-full h-1 bg-border rounded-full mb-3 overflow-hidden">
      <div className="h-full bg-green-500 rounded-full transition-all" style={{width:`${Math.round(answered/questions.length*100)}%`}}/>
    </div>
    <div className="grid grid-cols-4 gap-1">
      {questions.map((_,i)=>{
        const s=getStatus(i,questions)
        return <button key={i} onClick={()=>setCurrent(i)} className={`aspect-square rounded-md border text-xs font-semibold transition-colors hover:opacity-80 ${CLS[s]}`}>{i+1}</button>
      })}
    </div>
    <div className="flex flex-col gap-1 mt-3">
      {[['bg-green-100 border-green-300','Answered'],['bg-blue-100 border-blue-300','Current'],['bg-amber-100 border-amber-300','Flagged'],['bg-white border-border-2','Not visited']].map(([bg,label])=>(
        <div key={label} className="flex items-center gap-1.5 text-xs text-ink-2"><div className={`w-2.5 h-2.5 rounded-sm border ${bg}`}/>{label}</div>
      ))}
    </div>
  </div>
}
