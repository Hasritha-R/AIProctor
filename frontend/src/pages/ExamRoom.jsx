import{useState,useRef,useEffect}from'react'
import{useNavigate,useParams}from'react-router-dom'
import{ExamProvider,useExam}from'../context/ExamContext.jsx'
import{useExamTimer}from'../hooks/useExamTimer.js'
import{useProctoring}from'../hooks/useProctoring.js'
import{examApi}from'../api/examApi.js'
import TopBar from'../components/ui/TopBar.jsx'
import Spinner from'../components/ui/Spinner.jsx'
import QuestionGrid from'../components/sidebar/QuestionGrid.jsx'
import WebcamStrip from'../components/sidebar/WebcamStrip.jsx'
import SessionStats from'../components/sidebar/SessionStats.jsx'
import QuestionPanel from'../components/exam/QuestionPanel.jsx'
import NavBar from'../components/exam/NavBar.jsx'
import TabWarningBanner from'../components/exam/TabWarningBanner.jsx'

function ExamInner({questions,sessionId,examTitle,durationMinutes}){
  const navigate=useNavigate();const{examId}=useParams();const webcamRef=useRef(null)
  const[submitted,setSubmitted]=useState(false)
  const{current,answers,theoryText,getStatus}=useExam()
  const{display,isLow,stop}=useExamTimer(durationMinutes*60,handleSubmit)
  const{tabSwitches,mouseExits,warnings,showWarning,warningMsg,dismissWarning}=useProctoring({sessionId,webcamRef,enabled:!submitted})
  const question=questions[current]
  const answeredCount=questions.filter((_,i)=>getStatus(i,questions)==='answered').length
  const unanswered=questions.map((_,i)=>i).filter(i=>getStatus(i,questions)==='unvisited')

  async function handleSubmit(){
    if(submitted)return;setSubmitted(true);stop()
    try{
      const answerList=questions.map((q,i)=>({questionId:q.id,mcqSelected:q.type==='MCQ'?(answers[i]??null):null,theoryText:q.type==='THEORY'?(theoryText[i]??''):null}))
      const res=await examApi.submit(examId,{sessionId,answers:answerList,tabSwitches,mouseExits})
      navigate(`/result/${sessionId}`,{state:{result:res.data}})
    }catch(e){navigate(`/result/${sessionId}`)}
  }

  if(submitted)return(
    <div className="flex flex-col items-center justify-center min-h-screen bg-surface gap-4">
      <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center text-2xl text-green-600">✓</div>
      <p className="text-base font-semibold">Submitting your exam…</p>
      <p className="text-sm text-ink-2">{answeredCount}/{questions.length} questions answered</p>
      <Spinner/>
    </div>
  )

  return(
    <div className="flex flex-col h-screen bg-white overflow-hidden">
      <TopBar title={examTitle} timeDisplay={display} isLow={isLow}/>
      {showWarning&&<TabWarningBanner message={warningMsg} warnings={warnings} onDismiss={dismissWarning}/>}
      {current===questions.length-1&&unanswered.length>0&&(
        <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 border-b border-amber-200 text-xs text-amber-700">
          ⚠ Q{unanswered.map(i=>i+1).join(', Q')} unanswered. Go back or submit now.
        </div>
      )}
      <div className="flex flex-1 min-h-0">
        <div className="w-44 flex-shrink-0 bg-surface border-r border-border flex flex-col gap-5 p-3 overflow-y-auto">
          <QuestionGrid questions={questions}/>
          <WebcamStrip webcamRef={webcamRef}/>
          <SessionStats tabSwitches={tabSwitches} mouseExits={mouseExits} warnings={warnings}/>
        </div>
        <div className="flex-1 flex flex-col p-6 overflow-y-auto">
          <QuestionPanel question={question} qIndex={current} total={questions.length}/>
          <NavBar questions={questions} onSubmit={handleSubmit}/>
        </div>
      </div>
    </div>
  )
}

export default function ExamRoom(){
  const{examId}=useParams();const navigate=useNavigate()
  const[state,setState]=useState({loading:true,questions:[],sessionId:null,examTitle:'Exam',durationMinutes:90})
  useEffect(()=>{
    examApi.startExam(examId).then(r=>setState({loading:false,questions:r.data.questions,sessionId:r.data.sessionId,examTitle:r.data.examTitle||'Exam',durationMinutes:r.data.durationMinutes||90}))
    .catch(()=>setState({loading:false,sessionId:1,examTitle:'Data Structures & Algorithms',durationMinutes:90,questions:[
      {id:1,type:'MCQ',text:'What is the time complexity of binary search?',options:['O(n)','O(log n)','O(n log n)','O(1)'],marks:2},
      {id:2,type:'THEORY',text:'Explain the difference between a stack and a queue with real-world examples.',marks:5},
      {id:3,type:'MCQ',text:'Which data structure uses LIFO ordering?',options:['Queue','Linked List','Stack','Tree'],marks:2},
      {id:4,type:'THEORY',text:'Describe QuickSort. Give best, average and worst case time complexity.',marks:8},
      {id:5,type:'MCQ',text:'In a min-heap, the root always contains:',options:['Largest','Smallest','Median','Random'],marks:2},
      {id:6,type:'MCQ',text:'Which BST traversal gives sorted order?',options:['Pre-order','Post-order','In-order','Level-order'],marks:2},
      {id:7,type:'THEORY',text:'What is dynamic programming? Explain with the Fibonacci sequence.',marks:6},
      {id:8,type:'MCQ',text:'Space complexity of Merge Sort?',options:['O(1)','O(log n)','O(n)','O(n²)'],marks:2},
      {id:9,type:'MCQ',text:'A graph with no cycles is called a:',options:['Complete graph','Cyclic graph','Tree / DAG','Bipartite graph'],marks:2},
      {id:10,type:'THEORY',text:'Explain hashing and two collision resolution methods.',marks:5},
    ]}))
  },[examId])
  if(state.loading)return <div className="min-h-screen bg-surface flex items-center justify-center"><Spinner label="Loading exam…"/></div>
  return <ExamProvider><ExamInner {...state}/></ExamProvider>
}
