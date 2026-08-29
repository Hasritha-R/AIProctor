export default function SessionStats({tabSwitches,mouseExits,warnings}){
  return <div>
    <p className="section-label">Session</p>
    <div className="flex flex-col gap-1.5">
      {[['Tab switches',tabSwitches,tabSwitches>0?'text-amber-600':'text-ink'],['Mouse exits',mouseExits,mouseExits>2?'text-amber-600':'text-ink'],['Warnings',warnings,warnings>0?'text-red-600':'text-ink']].map(([label,val,cls])=>(
        <div key={label} className="flex justify-between items-center text-xs">
          <span className="text-ink-2">{label}</span>
          <span className={`font-semibold tabular-nums ${cls}`}>{val}</span>
        </div>
      ))}
    </div>
  </div>
}
