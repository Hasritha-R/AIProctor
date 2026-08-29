import{useState,useEffect}from'react'
import{useNavigate}from'react-router-dom'
import{useAuth}from'../hooks/useAuth.js'
import{examApi}from'../api/examApi.js'
import Spinner from'../components/ui/Spinner.jsx'
const ICONS={DATA_STRUCTURES:'🌲',NETWORKS:'🌐',DBMS:'🗄️',CIRCUITS:'⚡'}
export default function ExamList(){
  const{user}=useAuth();const navigate=useNavigate()
  const[exams,setExams]=useState([]);const[loading,setLoading]=useState(true)
  useEffect(()=>{
    examApi.listExams().then(r=>setExams(r.data)).catch(()=>setExams([
      {id:1,title:'Data Structures & Algorithms - CSE-A',subject:'DATA_STRUCTURES',section:'CSE-A',durationMinutes:90},
      {id:3,title:'Computer Networks - IT-A',subject:'NETWORKS',section:'IT-A',durationMinutes:90},
      {id:5,title:'Circuit Theory - ECE-A',subject:'CIRCUITS',section:'ECE-A',durationMinutes:90},
      {id:7,title:'Database Management Systems - MCA',subject:'DBMS',section:'MCA',durationMinutes:90},
    ])).finally(()=>setLoading(false))
  },[])
  if(loading) return <div className="min-h-screen bg-surface flex items-center justify-center"><Spinner/></div>
  return(
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="w-full max-w-xl">
        <div className="text-center mb-8">
          <h1 className="text-lg font-bold text-ink">Select your exam</h1>
          <p className="text-sm text-ink-2 mt-1">Hi {user?.name} · {user?.section&&`Section ${user.section} · `}Choose the exam assigned to you</p>
        </div>
        <div className="flex flex-col gap-3">
          {exams.map(exam=>(
            <button key={exam.id} onClick={()=>navigate(`/exam/${exam.id}`)} className="card p-4 flex items-center gap-4 hover:border-brand-blue hover:shadow-md transition-all text-left group">
              <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center text-2xl flex-shrink-0">{ICONS[exam.subject]||'📝'}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-ink group-hover:text-brand-blue transition-colors">{exam.title}</p>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  {exam.section&&<span className="badge badge-blue">{exam.section}</span>}
                  <span className="badge badge-gray">{exam.durationMinutes} min</span>
                </div>
              </div>
              <span className="text-ink-3 group-hover:text-brand-blue transition-colors text-lg">→</span>
            </button>
          ))}
        </div>
        <p className="text-center text-xs text-ink-3 mt-6">Questions are randomly generated per student for your section.</p>
      </div>
    </div>
  )
}
