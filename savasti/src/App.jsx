import { useState } from 'react'
import Login from './components/Login'
import PatientDashboard from './components/PatientDashboard'
import DoctorDashboard from './components/DoctorDashboard'
import NurseDashboard from './components/NurseDashboard'
import LabTechnicianDashboard from './components/LabTechnicianDashboard'
import PharmacistDashboard from './components/PharmacistDashboard'
import CounselorDashboard from './components/CounselorDashboard'
import AdminDashboard from './components/AdminDashboard'
import SuperAdminDashboard from './components/SuperAdminDashboard'
import AnalyticsPage from './components/AnalyticsPage'

function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [currentRole, setCurrentRole] = useState(null)

  const handleLogin = (role) => {
    setCurrentUser('User')
    setCurrentRole(role)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setCurrentRole(null)
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div>
      {currentRole === 'patient' && <PatientDashboard onLogout={handleLogout} />}
      {currentRole === 'doctor' && <DoctorDashboard onLogout={handleLogout} />}
      {currentRole === 'nurse' && <NurseDashboard onLogout={handleLogout} />}
      {currentRole === 'lab_technician' && <LabTechnicianDashboard onLogout={handleLogout} />}
      {currentRole === 'pharmacist' && <PharmacistDashboard onLogout={handleLogout} />}
      {currentRole === 'counselor' && <CounselorDashboard onLogout={handleLogout} />}
      {currentRole === 'admin' && <AdminDashboard onLogout={handleLogout} />}
      {currentRole === 'super_admin' && <SuperAdminDashboard onLogout={handleLogout} />}
      {currentRole == 'analytics' && <AnalyticsPage onLogout={handleLogut} />}
    </div>
  )
}

export default App