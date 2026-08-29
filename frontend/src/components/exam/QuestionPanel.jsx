import Badge from '../ui/Badge.jsx'
import MCQOptions from './MCQOptions.jsx'
import TheoryInput from './TheoryInput.jsx'
export default function QuestionPanel({question,qIndex,total}){
  if(!question) return null
  const isMCQ=question.type==='MCQ'
  return <div className="flex flex-col gap-5 flex-1">
    <div className="flex items-center gap-2 flex-wrap">
      <Badge variant={isMCQ?'blue':'amber'}>{isMCQ?'Multiple choice':'Theory / written'}</Badge>
      <Badge variant="gray">{question.marks} mark{question.marks>1?'s':''}</Badge>
      <span className="text-xs text-ink-3 ml-auto tabular-nums">Q{qIndex+1} of {total}</span>
    </div>
    <p className="text-sm font-semibold text-ink leading-relaxed">{question.text}</p>
    {isMCQ?<MCQOptions question={question} qIndex={qIndex}/>:<TheoryInput qIndex={qIndex}/>}
  </div>
}
