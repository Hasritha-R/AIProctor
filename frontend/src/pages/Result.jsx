import{useEffect,useState}from'react'
import{useNavigate,useParams,useLocation}from'react-router-dom'
import{examApi}from'../api/examApi.js'
import Badge from'../components/ui/Badge.jsx'
import Spinner from'../components/ui/Spinner.jsx'
export default function Result(){
  const{sessionId}=useParams();const location=useLocation();const navigate=useNavigate()
  const[r,setR]=useState(location.state?.result||null);const[loading,setLoading]=useState(!r)
  useEffect(()=>{if(!r){examApi.getResult(sessionId).then(res=>setR(res.data)).catch(()=>setR({studentName:'Student',totalScore:0,outOf:100,answeredCount:0,totalQuestions:10,timeTaken:'N/A',status:'SUBMITTED',mcqResults:[],theoryScores:[]})).finally(()=>setLoading(false))}else{setLoading(false)}},[])
  if(loading)return <div className="min-h-screen bg-surface flex items-center justify-center"><Spinner/></div>
  if(r?.status==='CANCELLED'){navigate('/cancelled');return null}
  const pct=Math.round((r.totalScore/r.outOf)*100)||0
  const ringColor=pct>=70?'#16a34a':pct>=50?'#d97706':'#dc2626'
  const ringBg=pct>=70?'#f0fdf4':pct>=50?'#fffbeb':'#fef2f2'
  const mcqCorrect=(r.mcqResults||[]).filter(m=>m.correct).length
  const thTotal=(r.theoryScores||[]).reduce((a,t)=>a+t.score,0)
  const thOutOf=(r.theoryScores||[]).reduce((a,t)=>a+t.outOf,0)
  return(
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="w-full max-w-xl flex flex-col gap-4">
        <div className="card overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-3 bg-white border-b border-border">
            <span className="text-sm font-semibold text-ink flex-1">Exam Result</span>
            <Badge variant="green">✓ Submitted</Badge>
          </div>
          <div className="p-6 flex flex-col items-center gap-5">
            <div className="w-28 h-28 rounded-full border-4 flex flex-col items-center justify-center gap-0.5" style={{borderColor:ringColor,background:ringBg}}>
              <span className="text-3xl font-bold" style={{color:ringColor}}>{r.totalScore}</span>
              <span className="text-xs text-ink-3">out of {r.outOf}</span>
            </div>
            <div className="text-center">
              <p className="text-base font-semibold text-ink">Well done, {r.studentName?.split(' ')[0]}!</p>
              <p className="text-xs text-ink-2 mt-1">Your exam has been submitted and recorded.</p>
            </div>
            <div className="grid grid-cols-4 gap-2 w-full">
              {[{label:'Answered',value:`${r.answeredCount}/${r.totalQuestions}`,color:'text-ink'},
                {label:'MCQ correct',value:`${mcqCorrect}/${(r.mcqResults||[]).length}`,color:'text-green-700'},
                {label:'Theory marks',value:`${thTotal}/${thOutOf}`,color:'text-amber-700'},
                {label:'Time taken',value:r.timeTaken,color:'text-ink'}].map(({label,value,color})=>(
                <div key={label} className="bg-surface border border-border rounded-xl p-3 text-center">
                  <p className="text-xs text-ink-3 mb-1">{label}</p>
                  <p className={`text-base font-bold ${color}`}>{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        {(r.mcqResults||[]).length>0&&(
          <div className="card overflow-hidden">
            <div className="px-5 py-3 border-b border-border"><p className="text-sm font-semibold text-ink">MCQ answers</p></div>
            <div className="grid" style={{gridTemplateColumns:`repeat(${Math.min((r.mcqResults||[]).length,6)},1fr)`}}>
              {(r.mcqResults||[]).map((m,i)=>(
                <div key={i} className="flex flex-col items-center py-3 border-r border-border last:border-r-0">
                  <span className="text-xs text-ink-3 mb-2">Q{m.qNum}</span>
                  <Badge variant={m.correct?'green':'red'}>{m.selected} {m.correct?'✓':'✗'}</Badge>
                </div>
              ))}
            </div>
          </div>
        )}
        {(r.theoryScores||[]).length>0&&(
          <div className="card overflow-hidden">
            <div className="px-5 py-3 border-b border-border"><p className="text-sm font-semibold text-ink">Theory marks</p></div>
            <div className="flex flex-col divide-y divide-border">
              {(r.theoryScores||[]).map((t,i)=>{
                const p=t.outOf>0?t.score/t.outOf:0;const bar=p>=0.7?'#16a34a':'#d97706'
                return <div key={i} className="flex items-center gap-4 px-5 py-3">
                  <span className="text-xs text-ink-2 flex-1">{t.label}</span>
                  <div className="w-24 h-1.5 bg-border rounded-full overflow-hidden"><div className="h-full rounded-full" style={{width:`${p*100}%`,background:bar}}/></div>
                  <span className="text-sm font-semibold text-ink tabular-nums w-10 text-right">{t.score}/{t.outOf}</span>
                </div>
              })}
            </div>
          </div>
        )}
        <p className="text-center text-xs text-ink-3">Results are final. Contact your instructor for any queries.</p>
      </div>
    </div>
  )
}
