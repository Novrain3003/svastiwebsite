import { useState } from 'react'

function Login({ onLogin }) {
  const [loginMethod, setLoginMethod] = useState('password')
  const [selectedRole, setSelectedRole] = useState('patient')

  const handleSubmit = (e) => {
    e.preventDefault()
    onLogin(selectedRole)
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Svasti Telemedice</h1>
        <h2>Telemedicine Health Management System</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email / Phone</label>
            <input type="text" placeholder="Enter email or phone" required />
          </div>

          <div className="form-group">
            <label>Login Method</label>
            <select value={loginMethod} onChange={(e) => setLoginMethod(e.target.value)}>
              <option value="password">Password</option>
              <option value="otp">OTP</option>
            </select>
          </div>

          {loginMethod === 'password' ? (
            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Enter password" required />
            </div>
          ) : (
            <div className="form-group">
              <label>OTP</label>
              <input type="text" placeholder="Enter OTP" required />
            </div>
          )}

          <div className="form-group">
            <label>Select Role (Demo Purpose)</label>
            <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="nurse">Nurse</option>
              <option value="lab_technician">Lab Technician</option>
              <option value="pharmacist">Pharmacist</option>
              <option value="counselor">Counselor</option>
              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>
          </div>

          <button type="submit" className="login-btn">Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login