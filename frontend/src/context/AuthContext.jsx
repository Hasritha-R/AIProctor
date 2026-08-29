import { createContext, useState } from 'react'
export const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { const s=sessionStorage.getItem('proctor_user'); return s?JSON.parse(s):null } catch{return null} })
  function login(u)  { setUser(u); sessionStorage.setItem('proctor_user',JSON.stringify(u)) }
  function logout()  { setUser(null); sessionStorage.removeItem('proctor_user') }
  return <AuthContext.Provider value={{user,login,logout}}>{children}</AuthContext.Provider>
}
