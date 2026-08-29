export default function TopBar({title,timeDisplay,isLow}){
  return <div className="flex items-center gap-3 px-4 py-2.5 bg-surface border-b border-border">
    <span className="text-sm font-semibold text-ink flex-1 truncate">{title}</span>
    <span className="flex items-center gap-1.5 text-red-600 text-xs font-semibold">
      <span className="w-2 h-2 rounded-full bg-red-500 rec-pulse"/>Recording
    </span>
    <span className="text-ink-3 text-xs">|</span>
    <span className={`text-sm font-semibold tabular-nums ${isLow?'text-red-600':'text-ink'}`}>{timeDisplay}</span>
  </div>
}
