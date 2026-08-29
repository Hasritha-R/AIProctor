import{useState}from'react'
import{useNavigate,Link}from'react-router-dom'
import{useAuth}from'../hooks/useAuth.js'
import{authApi}from'../api/authApi.js'
export default function Login(){
  const[email,setEmail]=useState('');const[password,setPassword]=useState('');const[role,setRole]=useState('STUDENT');const[error,setError]=useState('');const[loading,setLoading]=useState(false)
  const{login}=useAuth();const navigate=useNavigate()
  async function handleSubmit(e){
    e.preventDefault();setError('');setLoading(true)
    try{const res=await authApi.login(email,password);login(res.data);navigate(res.data.role==='ADMIN'?'/admin':'/setup')}
    catch(err){setError(err.response?.data?.message||'Invalid email or password')}
    finally{setLoading(false)}
  }
  return(
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center">
            <span className="text-white font-bold text-xl">P</span>
          </div>
          <span className="text-xl font-bold text-ink">ProctorAI</span>
        </div>
        <div className="card p-6">
          <h1 className="text-base font-semibold text-ink mb-1">Sign in</h1>
          <p className="text-xs text-ink-3 mb-5">Enter your university credentials</p>
          <div className="flex rounded-lg border border-border overflow-hidden mb-5">
            {['STUDENT','ADMIN'].map(r=>(
              <button key={r} onClick={()=>setRole(r)} className={`flex-1 py-2 text-xs font-semibold transition-colors ${role===r?'bg-brand-blue text-white':'bg-white text-ink-2 hover:bg-surface'}`}>
                {r==='STUDENT'?'Student':'Admin'}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div><label className="text-xs font-semibold text-ink-2 block mb-1">Email</label>
              <input className="input" type="email" placeholder="you@university.edu" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
            <div><label className="text-xs font-semibold text-ink-2 block mb-1">Password</label>
              <input className="input" type="password" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
            {error&&<p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>}
            <button type="submit" disabled={loading} className="btn-primary mt-1 py-2.5">{loading?'Signing in…':'Sign in →'}</button>
          </form>
          <p className="text-center text-xs text-ink-3 mt-4">Don't have an account? <Link to="/register" className="text-brand-blue font-semibold hover:underline">Register here</Link></p>
        </div>
        <p className="text-center text-xs text-ink-3 mt-4">Powered by AI proctoring · Session will be recorded</p>
      </div>
    </div>
  )
}
