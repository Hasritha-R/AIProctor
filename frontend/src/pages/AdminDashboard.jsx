import{useState,useEffect,useRef}from'react'
import{useNavigate}from'react-router-dom'
import{adminApi}from'../api/adminApi.js'
import Badge from'../components/ui/Badge.jsx'
import RiskBar from'../components/ui/RiskBar.jsx'
import{riskBadgeClass,riskLabel,riskBorderClass}from'../utils/riskColor.js'
const MOCK=[
  {sessionId:'1',name:'Sneha Patel',roll:'21BCS047',section:'CSE-A',score:62,riskScore:0.91,currentQ:7,totalQ:10,status:'ACTIVE',alerts:['MULTIPLE_FACES','TAB_SWITCH x4','MOUSE_EXIT x7'],latestSnapshotB64:''},
  {sessionId:'2',name:'Rahul Sharma',roll:'21BIT031',section:'IT-A',score:71,riskScore:0.67,currentQ:9,totalQ:10,status:'ACTIVE',alerts:['HEAD_TURNED_RIGHT x3','VOICE_DETECTED'],latestSnapshotB64:''},
  {sessionId:'3',name:'Dev Mehta',roll:'21BCS058',section:'CSE-B',score:84,riskScore:0.38,currentQ:10,totalQ:10,status:'ACTIVE',alerts:['TAB_SWITCH x1'],latestSnapshotB64:''},
  {sessionId:'4',name:'Arjun Kumar',roll:'21BCS001',section:'CSE-A',score:76,riskScore:0.05,currentQ:10,totalQ:10,status:'SUBMITTED',alerts:[],latestSnapshotB64:''},
]
export default function AdminDashboard(){
  const navigate=useNavigate()
  const[students,setStudents]=useState([]);const[sortBy,setSortBy]=useState('risk');const[filter,setFilter]=useState('all');const[examId]=useState(1)
  const wsRef=useRef(null)
  useEffect(()=>{adminApi.getStudents(examId).then(r=>setStudents(r.data)).catch(()=>setStudents(MOCK))},[examId])
  useEffect(()=>{
    try{const ws=new WebSocket('ws://localhost:8081/ws');wsRef.current=ws
      ws.onmessage=evt=>{try{const m=JSON.parse(evt.data);if(m.sessionId&&m.riskScore!==undefined){
        setStudents(prev=>prev.map(s=>s.sessionId==m.sessionId?{...s,riskScore:m.riskScore,latestSnapshotB64:m.snapshotB64||s.latestSnapshotB64,alerts:[...new Set([...(m.alerts||[]),...s.alerts])].slice(0,5)}:s))
      }}catch(_){}}}catch(_){}
    return()=>wsRef.current?.close()
  },[])
  const sorted=[...students].sort((a,b)=>sortBy==='risk'?b.riskScore-a.riskScore:sortBy==='name'?a.name.localeCompare(b.name):(b.score||0)-(a.score||0)).filter(s=>filter==='flagged'?s.riskScore>=0.4:true)
  const flagged=students.filter(s=>s.riskScore>=0.7).length
  const active=students.filter(s=>s.status==='ACTIVE').length
  return(
    <div className="min-h-screen bg-surface">
      <div className="flex items-center gap-3 px-5 py-3 bg-white border-b border-border">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center text-white text-xs font-bold">AD</div>
        <span className="text-sm font-semibold text-ink flex-1">ProctorAI — Admin Dashboard</span>
        <span className="text-xs text-ink-3">{active} active · {students.length} total</span>
        {flagged>0&&<Badge variant="red">⚠ {flagged} flagged</Badge>}
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" title="Live updates"/>
      </div>
      <div className="flex items-center gap-2 px-5 py-2.5 bg-surface border-b border-border flex-wrap">
        <span className="text-xs text-ink-3">Sort:</span>
        {[['risk','Risk ↓'],['name','Name'],['score','Score']].map(([k,l])=>(
          <button key={k} onClick={()=>setSortBy(k)} className={`badge cursor-pointer ${sortBy===k?'badge-blue':'badge-gray'}`}>{l}</button>
        ))}
        <div className="flex-1"/>
        {[['all','All'],['flagged','Flagged only']].map(([k,l])=>(
          <button key={k} onClick={()=>setFilter(k)} className={`badge cursor-pointer ${filter===k?'badge-blue':'badge-gray'}`}>{l}</button>
        ))}
      </div>
      <div className="p-4 flex flex-col gap-2 max-w-5xl mx-auto">
        {sorted.map(s=>(
          <div key={s.sessionId} className={`flex items-center gap-3 p-3.5 rounded-xl border ${riskBorderClass(s.riskScore)}`}>
            <div className="w-10 h-8 rounded-md bg-surface border border-border flex items-center justify-center text-sm flex-shrink-0 overflow-hidden">
              {s.latestSnapshotB64?<img src={`data:image/jpeg;base64,${s.latestSnapshotB64}`} alt="snap" className="w-full h-full object-cover"/>:'🎥'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1.5">
                <span className="text-sm font-semibold text-ink">{s.name}</span>
                <Badge variant={riskBadgeClass(s.riskScore).replace('badge-','')}>{riskLabel(s.riskScore)}</Badge>
                {s.section&&<span className="badge badge-gray">{s.section}</span>}
                {s.alerts.slice(0,2).map((a,i)=><span key={i} className="text-xs text-ink-2 truncate max-w-[180px]">{a}</span>)}
                {s.status==='SUBMITTED'&&<Badge variant="gray">Submitted</Badge>}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-28"><RiskBar score={s.riskScore}/></div>
                <span className="text-xs text-ink-2">Score: {s.score??'—'}/100</span>
                <span className="text-xs text-ink-3">·</span>
                <span className="text-xs text-ink-2">Q{s.currentQ}/{s.totalQ}</span>
              </div>
            </div>
            {s.riskScore>=0.4&&<button onClick={()=>navigate(`/admin/review/${s.sessionId}`)} className="btn-danger text-xs flex-shrink-0">Review →</button>}
          </div>
        ))}
        {filter==='all'&&students.filter(s=>s.riskScore<0.4).length>0&&(
          <div className="flex items-center gap-3 p-3.5 rounded-xl border border-border bg-white opacity-70">
            <span className="text-base">👥</span>
            <span className="text-sm text-ink-2 flex-1">{students.filter(s=>s.riskScore<0.4).length} students — all low risk</span>
            <Badge variant="green">No action needed</Badge>
          </div>
        )}
      </div>
    </div>
  )
}
