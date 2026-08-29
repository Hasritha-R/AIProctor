import{useState}from'react'
import{useNavigate,Link}from'react-router-dom'
import{useAuth}from'../hooks/useAuth.js'
import{authApi}from'../api/authApi.js'
const SECTIONS=['CSE-A','CSE-B','IT-A','IT-B','ECE-A','ECE-B','MCA']
const SECTION_DEPT={'CSE-A':'Computer Science','CSE-B':'Computer Science','IT-A':'Information Tech','IT-B':'Information Tech','ECE-A':'Electronics','ECE-B':'Electronics','MCA':'MCA'}
export default function Register(){
  const[form,setForm]=useState({name:'',email:'',password:'',confirmPassword:'',section:'',rollNo:''})
  const[error,setError]=useState('');const[loading,setLoading]=useState(false)
  const{login}=useAuth();const navigate=useNavigate()
  function update(k,v){setForm(f=>({...f,[k]:v}))}
  async function handleSubmit(e){
    e.preventDefault();setError('')
    if(form.password!==form.confirmPassword){setError('Passwords do not match');return}
    if(form.password.length<6){setError('Password must be at least 6 characters');return}
    if(!form.section){setError('Please select your section');return}
    setLoading(true)
    try{
      const res=await authApi.register({name:form.name,email:form.email,password:form.password,section:form.section,department:SECTION_DEPT[form.section]||'',rollNo:form.rollNo})
      login(res.data);navigate('/setup')
    }catch(err){setError(err.response?.data?.message||'Registration failed')}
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
          <h1 className="text-base font-semibold text-ink mb-1">Create account</h1>
          <p className="text-xs text-ink-3 mb-5">Register with your university details</p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div><label className="text-xs font-semibold text-ink-2 block mb-1">Full name</label>
              <input className="input" placeholder="Arjun Kumar" value={form.name} onChange={e=>update('name',e.target.value)} required/></div>
            <div><label className="text-xs font-semibold text-ink-2 block mb-1">University email</label>
              <input className="input" type="email" placeholder="you@university.edu" value={form.email} onChange={e=>update('email',e.target.value)} required/></div>
            <div><label className="text-xs font-semibold text-ink-2 block mb-1">Section</label>
              <select className="input" value={form.section} onChange={e=>update('section',e.target.value)} required>
                <option value="">Select your section</option>
                {SECTIONS.map(s=><option key={s} value={s}>{s} — {SECTION_DEPT[s]}</option>)}
              </select></div>
            <div><label className="text-xs font-semibold text-ink-2 block mb-1">Roll number</label>
              <input className="input" placeholder="21BCS001" value={form.rollNo} onChange={e=>update('rollNo',e.target.value)}/></div>
            <div><label className="text-xs font-semibold text-ink-2 block mb-1">Password</label>
              <input className="input" type="password" placeholder="Min 6 characters" value={form.password} onChange={e=>update('password',e.target.value)} required/></div>
            <div><label className="text-xs font-semibold text-ink-2 block mb-1">Confirm password</label>
              <input className="input" type="password" placeholder="Re-enter password" value={form.confirmPassword} onChange={e=>update('confirmPassword',e.target.value)} required/></div>
            {error&&<p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>}
            <button type="submit" disabled={loading} className="btn-primary mt-1 py-2.5">{loading?'Creating account…':'Create account →'}</button>
          </form>
          <p className="text-center text-xs text-ink-3 mt-4">Already have an account? <Link to="/login" className="text-brand-blue font-semibold hover:underline">Sign in</Link></p>
        </div>
      </div>
    </div>
  )
}
