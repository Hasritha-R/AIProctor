import{useState,useEffect}from'react'
import{useNavigate,useParams}from'react-router-dom'
import{adminApi}from'../api/adminApi.js'
import Badge from'../components/ui/Badge.jsx'
import Spinner from'../components/ui/Spinner.jsx'
const LEVEL={MULTIPLE_FACES:'danger',TAB_SWITCH:'danger',VOICE_DETECTED:'warn',MOUSE_EXIT:'warn',HEAD_TURNED_LEFT:'warn',HEAD_TURNED_RIGHT:'warn',FACE_AWAY:'info',MOBILE_DETECTED:'danger'}
const ICON={danger:'⚠',warn:'↗',info:'👤'}
const CLS={danger:'bg-red-50 border-red-200',warn:'bg-amber-50 border-amber-200',info:'bg-surface border-border'}
const TCLS={danger:'text-red-600',warn:'text-amber-600',info:'text-ink-3'}
const MOCK_EVENTS=[
  {id:1,eventType:'MULTIPLE_FACES',detail:'2 faces',snapshotB64:'',occurredAt:'2024-06-19T14:23:01'},
  {id:2,eventType:'TAB_SWITCH',detail:'',snapshotB64:'',occurredAt:'2024-06-19T14:18:44'},
  {id:3,eventType:'VOICE_DETECTED',detail:'3.2 sec',snapshotB64:'',occurredAt:'2024-06-19T14:20:44'},
  {id:4,eventType:'MOUSE_EXIT',detail:'',snapshotB64:'',occurredAt:'2024-06-19T14:21:10'},
  {id:5,eventType:'HEAD_TURNED_RIGHT',detail:'Yaw 34°',snapshotB64:'',occurredAt:'2024-06-19T14:22:05'},
]
export default function StudentReview(){
  const navigate=useNavigate();const{sessionId}=useParams()
  const[events,setEvents]=useState([]);const[loading,setLoading]=useState(true)
  const[snapIdx,setSnapIdx]=useState(0);const[verdict,setVerdict]=useState('');const[note,setNote]=useState('');const[override,setOverride]=useState('');const[confirmed,setConfirmed]=useState(false)
  const session={name:'Sneha Patel',roll:'21BCS047',section:'CSE-A',score:62,riskScore:0.91}
  useEffect(()=>{adminApi.getEvents(sessionId).then(r=>setEvents(r.data)).catch(()=>setEvents(MOCK_EVENTS)).finally(()=>setLoading(false))},[sessionId])
  const snapshots=events.filter(e=>e.snapshotB64&&e.snapshotB64.length>10)
  const snap=snapshots[snapIdx]
  async function handleConfirm(){
    if(!verdict)return
    try{await adminApi.submitVerdict({sessionId:Number(sessionId),verdict,note,overrideScore:override?Number(override):null})}catch(_){}
    setConfirmed(true);setTimeout(()=>navigate('/admin'),1500)
  }
  if(loading)return <div className="min-h-screen bg-surface flex items-center justify-center"><Spinner/></div>
  if(confirmed)return <div className="min-h-screen bg-surface flex items-center justify-center"><div className="card p-8 flex flex-col items-center gap-3"><div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-xl text-green-600">✓</div><p className="text-sm font-semibold text-ink">Action applied</p><p className="text-xs text-ink-3">Returning to dashboard…</p></div></div>
  return(
    <div className="min-h-screen bg-surface flex flex-col">
      <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-border">
        <button className="btn text-xs" onClick={()=>navigate('/admin')}>← Back</button>
        <div className="w-8 h-8 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-xs font-bold text-red-600">{session.name.split(' ').map(n=>n[0]).join('')}</div>
        <span className="text-sm font-semibold text-ink flex-1">{session.name} <span className="font-normal text-ink-3 text-xs">· {session.roll} · {session.section}</span></span>
        <Badge variant="red">Risk {session.riskScore.toFixed(2)}</Badge>
        <Badge variant="gray">Score {session.score}/100</Badge>
      </div>
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <div className="w-56 flex-shrink-0 bg-surface border-r border-border p-3 overflow-y-auto flex flex-col gap-2">
          <p className="section-label">Event timeline</p>
          {events.map(ev=>{const level=LEVEL[ev.eventType]||'info';return(
            <div key={ev.id} className={`flex gap-2.5 p-2.5 rounded-lg border cursor-pointer ${CLS[level]}`} onClick={()=>{const si=snapshots.indexOf(ev);if(si>=0)setSnapIdx(si)}}>
              <span className={`text-base flex-shrink-0 ${TCLS[level]}`}>{ICON[level]}</span>
              <div><p className={`text-xs font-semibold ${TCLS[level]}`}>{ev.eventType.replace(/_/g,' ')}</p><p className="text-xs text-ink-3">{ev.occurredAt?.substring(11,19)}{ev.detail?` · ${ev.detail}`:''}</p></div>
            </div>
          )})}
        </div>
        <div className="flex-1 p-4 flex flex-col gap-3 border-r border-border overflow-y-auto">
          <p className="section-label">Flagged snapshot</p>
          <div className="border-2 border-red-200 rounded-xl overflow-hidden bg-gray-900 aspect-video relative flex items-center justify-center">
            {snap?.snapshotB64?<img src={`data:image/jpeg;base64,${snap.snapshotB64}`} alt="snapshot" className="w-full h-full object-cover"/>:<>
              <span className="text-5xl opacity-20">📷</span>
              <div className="absolute top-[18%] left-[28%] w-[22%] h-[38%] border-2 border-red-500 rounded-lg"/>
              <div className="absolute top-[12%] left-[27%] bg-red-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">Student</div>
              <div className="absolute top-[15%] left-[58%] w-[18%] h-[32%] border-2 border-dashed border-amber-400 rounded-lg"/>
              <div className="absolute top-[9%] left-[57%] bg-amber-500 text-white text-xs font-bold px-1.5 py-0.5 rounded">Unknown</div>
              <div className="absolute bottom-2 right-3 text-red-400 text-xs font-semibold">{events[0]?.occurredAt?.substring(11,19)}</div>
            </>}
          </div>
          <div className="flex items-center gap-2">
            <button className="btn text-xs" onClick={()=>setSnapIdx(i=>Math.max(0,i-1))} disabled={snapIdx===0}>← Prev</button>
            <span className="text-xs text-ink-3 flex-1 text-center">{snapshots.length>0?`Snapshot ${snapIdx+1} of ${snapshots.length}`:'No snapshots yet'}</span>
            <button className="btn text-xs" onClick={()=>setSnapIdx(i=>Math.min(snapshots.length-1,i+1))} disabled={snapIdx>=snapshots.length-1}>Next →</button>
          </div>
          <div className="bg-surface border border-border rounded-xl p-4">
            <p className="section-label">AI summary</p>
            <p className="text-sm text-ink leading-relaxed">{events.length} events detected. {events.filter(e=>LEVEL[e.eventType]==='danger').length} high-severity alerts: {events.filter(e=>LEVEL[e.eventType]==='danger').map(e=>e.eventType.replace(/_/g,' ')).join(', ')}. Session flagged as <span className="text-red-600 font-semibold">{session.riskScore>=0.7?'high risk':session.riskScore>=0.4?'medium risk':'low risk'}</span>.</p>
          </div>
        </div>
        <div className="w-52 p-4 flex flex-col gap-4 overflow-y-auto bg-white">
          <p className="section-label">Admin action</p>
          <div className="flex flex-col gap-2">
            {[{key:'CHEAT',icon:'✕',label:'Confirm cheating',sub:'Cancel · zero score',cls:'border-red-200 bg-red-50',act:'border-red-400 bg-red-100'},
              {key:'FALSE_POSITIVE',icon:'○',label:'False positive',sub:'Keep score',cls:'border-border bg-white',act:'border-blue-300 bg-blue-50'},
              {key:'FORCE_SUBMIT',icon:'→',label:'Force submit',sub:'End exam now',cls:'border-border bg-white',act:'border-green-300 bg-green-50'}].map(v=>(
              <button key={v.key} onClick={()=>setVerdict(v.key)} className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all w-full ${verdict===v.key?v.act:v.cls}`}>
                <span className="text-base text-ink-3">{v.icon}</span>
                <div><p className="text-xs font-semibold text-ink">{v.label}</p><p className="text-xs text-ink-3">{v.sub}</p></div>
              </button>
            ))}
          </div>
          <div className="h-px bg-border"/>
          <div><p className="text-xs font-semibold text-ink-2 mb-1">Admin note</p><textarea className="textarea text-xs min-h-[60px]" placeholder="Add note…" value={note} onChange={e=>setNote(e.target.value)}/></div>
          <div><p className="text-xs font-semibold text-ink-2 mb-1">Override score</p>
            <div className="flex items-center gap-2"><input type="number" min={0} max={100} value={override} onChange={e=>setOverride(e.target.value)} className="input w-16 text-sm font-semibold" placeholder={String(session.score)}/><span className="text-xs text-ink-3">/ 100</span></div>
          </div>
          <button disabled={!verdict} onClick={handleConfirm} className="btn-danger w-full justify-center font-semibold disabled:opacity-40">Confirm action</button>
          <button className="btn w-full justify-center text-xs" onClick={()=>navigate('/admin')}>Skip — review next</button>
        </div>
      </div>
    </div>
  )
}
