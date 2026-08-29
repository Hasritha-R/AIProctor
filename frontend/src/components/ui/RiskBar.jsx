import { riskBarColor } from '../../utils/riskColor.js'
export default function RiskBar({score,showLabel=true}){
  const pct=Math.round((score||0)*100), color=riskBarColor(score||0)
  return <div className="flex items-center gap-2">
    <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
      <div className="h-full rounded-full transition-all" style={{width:`${pct}%`,background:color}}/>
    </div>
    {showLabel&&<span className="text-xs font-semibold tabular-nums" style={{color}}>{(score||0).toFixed(2)}</span>}
  </div>
}
