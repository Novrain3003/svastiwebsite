import { useState } from 'react'
import AppointmentPage from '../pages/AppointmentPage'
import EMRPage from '../pages/EMRPage'
import LabPage from '../pages/LabPage'
import PharmacyPage from '../pages/PharmacyPage'
import CounselingPage from '../pages/CounselingPage'
import NotificationPages from './NotificationPages'
import CalendarView from './CalendarView'

function PatientDashboard({ onLogout }) {
  const [activePage, setActivePage] = useState('dashboard')

  return (
    <div className="dashboard-container">
      <nav className="sidebar">
        <h2>Svasti</h2>
        <p className="user-info">Patient: John Doe</p>
        <ul className="nav-menu">
          <li onClick={() => setActivePage('dashboard')} className={activePage === 'dashboard' ? 'active' : ''}>
            Dashboard
          </li>
          <li onClick={() => setActivePage('appointments')} className={activePage === 'appointments' ? 'active' : ''}>
            Appointments
          </li>
          <li onClick={() => setActivePage('emr')} className={activePage === 'emr' ? 'active' : ''}>
            Medical Records
          </li>
          <li onClick={() => setActivePage('lab')} className={activePage === 'lab' ? 'active' : ''}>
            Lab Reports
          </li>
          <li onClick={() => setActivePage('pharmacy')} className={activePage === 'pharmacy' ? 'active' : ''}>
            Pharmacy
          </li>
          <li onClick={() => setActivePage('counseling')} className={activePage === 'counseling' ? 'active' : ''}>
            Counseling
          </li>
          <li onClick={() => setActivePage('notifications')} className={activePage === 'notifications' ? 'active' : ''}>
  Notifications
</li>
<li onClick={() => setActivePage('calendar')} className={activePage === 'calendar' ? 'active' : ''}>
  Calendar
</li>
        </ul>
        <button onClick={onLogout} className="logout-btn">Logout</button>
      </nav>

      <main className="main-content">
        {activePage === 'dashboard' && (
          <div>
            <h1>Welcome, John Doe</h1>
            
            <div className="dashboard-grid">
              <div className="card">
                <h3>Upcoming Appointments</h3>
                <div className="appointment-item">
                  <p><strong>Dr. Sarah Smith</strong></p>
                  <p>Date: 20 Dec 2025, 10:00 AM</p>
                  <p>Type: General Consultation</p>
                </div>
                <div className="appointment-item">
                  <p><strong>Dr. Mike Johnson</strong></p>
                  <p>Date: 22 Dec 2025, 3:00 PM</p>
                  <p>Type: Follow-up</p>
                </div>
                <button className="btn-primary" onClick={() => setActivePage('appointments')}>
                  View All Appointments
                </button>
              </div>

              <div className="card">
                <h3>Quick Actions</h3>
                <button className="action-btn" onClick={() => setActivePage('appointments')}>
                  Book Appointment
                </button>
                <button className="action-btn" onClick={() => setActivePage('emr')}>
                  View Medical Records
                </button>
                <button className="action-btn" onClick={() => setActivePage('pharmacy')}>
                  Order Medicine
                </button>
              </div>

              <div className="card">
                <h3>Recent Lab Reports</h3>
                <div className="report-item">
                  <p><strong>Blood Test</strong></p>
                  <p>Date: 15 Dec 2025</p>
                  <p>Status: Completed</p>
                </div>
                <div className="report-item">
                  <p><strong>X-Ray</strong></p>
                  <p>Date: 10 Dec 2025</p>
                  <p>Status: Completed</p>
                </div>
                <button className="btn-primary" onClick={() => setActivePage('lab')}>
                  View All Reports
                </button>
              </div>

              <div className="card">
                <h3>Prescriptions</h3>
                <div className="prescription-item">
                  <p><strong>Paracetamol 500mg</strong></p>
                  <p>Prescribed by: Dr. Sarah Smith</p>
                  <p>Date: 15 Dec 2025</p>
                </div>
                <button className="btn-primary" onClick={() => setActivePage('pharmacy')}>
                  View All Prescriptions
                </button>
              </div>

              <div className="card">
                <h3>Counseling Sessions</h3>
                <div className="session-item">
                  <p><strong>Next Session</strong></p>
                  <p>Counselor: Jane Doe</p>
                  <p>Date: 18 Dec 2025, 2:00 PM</p>
                </div>
                <button className="btn-primary" onClick={() => setActivePage('counseling')}>
                  View Sessions
                </button>
              </div>
            </div>
          </div>
        )}

        {activePage === 'appointments' && <AppointmentPage role="patient" />}
        {activePage === 'emr' && <EMRPage role="patient" />}
        {activePage === 'lab' && <LabPage role="patient" />}
        {activePage === 'pharmacy' && <PharmacyPage role="patient" />}
        {activePage === 'counseling' && <CounselingPage role="patient" />}
        {activePage === 'notifications' && <NotificationsPage role="patient" />}
        {activePage === 'calendar' && <CalendarView role="patient" />}
      </main>
    </div>
  )
}

export default PatientDashboard