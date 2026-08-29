import axios from 'axios'
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL||'http://localhost:8081', timeout:15000 })
api.interceptors.request.use(cfg=>{ try{ const s=sessionStorage.getItem('proctor_user'); if(s){const{token}=JSON.parse(s);if(token)cfg.headers.Authorization=`Bearer ${token}`} }catch(_){} return cfg })
api.interceptors.response.use(r=>r, err=>{ if(err.response?.status===401){sessionStorage.removeItem('proctor_user');window.location.href='/login'} return Promise.reject(err) })
export default api
