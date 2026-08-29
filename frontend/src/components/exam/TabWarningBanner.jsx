export default function TabWarningBanner({message,warnings,onDismiss}){
  return <div className="flex items-start gap-3 px-4 py-3 bg-red-50 border-b border-red-200">
    <span className="text-red-500 text-lg flex-shrink-0">⚠</span>
    <div className="flex-1">
      <p className="text-sm font-semibold text-red-700">Warning {warnings} — {message}</p>
      <p className="text-xs text-red-500 mt-0.5">A 3rd violation triggers auto-submit. This has been recorded.</p>
    </div>
    <button onClick={onDismiss} className="text-xs px-2.5 py-1 rounded border border-red-200 text-red-600 hover:bg-red-100 flex-shrink-0">Dismiss</button>
  </div>
}
