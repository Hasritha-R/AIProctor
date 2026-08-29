export default function ExamCancelled(){
  return(
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="card w-full max-w-md overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-3 bg-white border-b border-border">
          <span className="text-sm font-semibold text-ink flex-1">Exam Result</span>
          <span className="badge badge-red">Cancelled</span>
        </div>
        <div className="p-8 flex flex-col items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-red-50 border-2 border-red-200 flex items-center justify-center text-3xl">🚫</div>
          <div className="text-center">
            <h1 className="text-base font-semibold text-ink">Exam result invalidated</h1>
            <p className="text-sm text-ink-2 mt-2 leading-relaxed max-w-xs">Your session was flagged for a policy violation and reviewed by your instructor. Your result has been cancelled.</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-red-50 border border-red-200 rounded-xl px-6 py-4 text-center">
              <p className="text-xs text-ink-3 mb-1">Final score</p>
              <p className="text-2xl font-bold text-red-600">0 / 100</p>
            </div>
            <div className="bg-surface border border-border rounded-xl px-6 py-4 text-center">
              <p className="text-xs text-ink-3 mb-1">Status</p>
              <p className="text-lg font-bold text-red-600">Cancelled</p>
            </div>
          </div>
          <p className="text-xs text-ink-3">Contact your instructor for details.</p>
        </div>
      </div>
    </div>
  )
}
