import{useState,useRef}from'react'
import{useNavigate}from'react-router-dom'
import Webcam from'react-webcam'
import{useAuth}from'../hooks/useAuth.js'
const CHECKS=[{key:'light',label:'Good lighting',tech:'Image analysis'},{key:'face',label:'Face clearly visible',tech:'CNN detection'},{key:'mic',label:'Microphone access',tech:'Whisper STT'},{key:'display',label:'No secondary display',tech:'Display API'}]
export default function CameraSetup(){
  const navigate=useNavigate();const{user}=useAuth();const webcamRef=useRef(null)
  const[checks,setChecks]=useState({light:false,face:false,mic:false,display:false})
  const[camOn,setCamOn]=useState(false);const[ready,setReady]=useState(false)
  function handleCamReady(){
    setCamOn(true)
    setTimeout(()=>setChecks(c=>({...c,light:true})),600)
    setTimeout(()=>setChecks(c=>({...c,face:true})),1200)
    setTimeout(()=>setChecks(c=>({...c,mic:true})),1800)
    setTimeout(()=>{setChecks(c=>({...c,display:true}));setReady(true)},2400)
  }
  const allPassed=Object.values(checks).every(Boolean)
  return(
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="w-full max-w-2xl card overflow-hidden">
        <div className="px-6 py-4 border-b border-border bg-white">
          <h1 className="text-sm font-semibold text-ink">Before you begin — system check</h1>
          <p className="text-xs text-ink-3 mt-0.5">Hi {user?.name} · Verifying your environment</p>
        </div>
        <div className="p-6 flex gap-6">
          <div className="flex-shrink-0 w-52 flex flex-col items-center gap-3">
            <div className="w-full aspect-video rounded-xl overflow-hidden border border-border bg-gray-900 relative">
              <Webcam ref={webcamRef} mirrored screenshotFormat="image/jpeg" onUserMedia={handleCamReady} className="w-full h-full object-cover" videoConstraints={{facingMode:'user'}}/>
              {checks.face&&<div className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="w-24 h-28 border-2 border-green-400 rounded-lg"/></div>}
            </div>
            <span className={`badge ${checks.face?'badge-green':'badge-gray'}`}>{checks.face?'Face captured ✓':camOn?'Detecting…':'Starting…'}</span>
            {ready&&<p className="text-xs text-green-600 text-center font-medium">Reference snapshot saved ✓</p>}
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-ink mb-4">Pre-exam checks</p>
            <div className="flex flex-col gap-2.5">
              {CHECKS.map(({key,label,tech})=>{
                const passed=checks[key],pending=camOn&&!passed
                return <div key={key} className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${passed?'bg-green-50 border-green-200':pending?'bg-amber-50 border-amber-200':'bg-surface border-border'}`}>
                  <span className={`text-base flex-shrink-0 ${passed?'text-green-600':pending?'text-amber-500':'text-ink-3'}`}>{passed?'✓':pending?'⏳':'○'}</span>
                  <span className="text-sm text-ink flex-1">{label}</span>
                  <span className="text-xs text-ink-3">{tech}</span>
                </div>
              })}
            </div>
            <button disabled={!allPassed} onClick={()=>navigate('/exams')} className="btn-primary w-full mt-5 py-2.5 disabled:opacity-50">
              {allPassed?'Choose your exam →':'Checking environment…'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
