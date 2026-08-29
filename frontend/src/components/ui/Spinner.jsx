export default function Spinner({label='Loading…'}){
  return <div className="flex flex-col items-center justify-center gap-3 py-12">
    <div className="w-7 h-7 border-2 border-border border-t-brand-blue rounded-full animate-spin"/>
    {label&&<p className="text-sm text-ink-2">{label}</p>}
  </div>
}
