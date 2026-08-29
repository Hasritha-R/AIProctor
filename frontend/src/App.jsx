import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { useAuth } from './hooks/useAuth.js'
import Login          from './pages/Login.jsx'
import Register       from './pages/Register.jsx'
import CameraSetup    from './pages/CameraSetup.jsx'
import ExamList       from './pages/ExamList.jsx'
import ExamRoom       from './pages/ExamRoom.jsx'
import Result         from './pages/Result.jsx'
import ExamCancelled  from './pages/ExamCancelled.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import StudentReview  from './pages/StudentReview.jsx'

function Guard({ children, role }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace/>
  if (role && user.role !== role) return <Navigate to="/login" replace/>
  return children
}
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login"    element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/setup"    element={<Guard role="STUDENT"><CameraSetup/></Guard>}/>
          <Route path="/exams"    element={<Guard role="STUDENT"><ExamList/></Guard>}/>
          <Route path="/exam/:examId" element={<Guard role="STUDENT"><ExamRoom/></Guard>}/>
          <Route path="/result/:sessionId" element={<Guard role="STUDENT"><Result/></Guard>}/>
          <Route path="/cancelled" element={<Guard role="STUDENT"><ExamCancelled/></Guard>}/>
          <Route path="/admin"    element={<Guard role="ADMIN"><AdminDashboard/></Guard>}/>
          <Route path="/admin/review/:sessionId" element={<Guard role="ADMIN"><StudentReview/></Guard>}/>
          <Route path="/"         element={<Navigate to="/login" replace/>}/>
          <Route path="*"         element={<Navigate to="/login" replace/>}/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
