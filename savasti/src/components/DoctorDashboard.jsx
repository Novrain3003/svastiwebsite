import { useState } from 'react'
import AppointmentPage from '../pages/AppointmentPage'
import EMRPage from '../pages/EMRPage'
import LabPage from '../pages/LabPage'
import PharmacyPage from '../pages/PharmacyPage'
import CalendarView from './CalendarView'

function DoctorDashboard({ onLogout }) {
  const [activePage, setActivePage] = useState('dashboard')

  return (
    <div className="dashboard-container">
      <nav className="sidebar">
        <h2>Svasti</h2>
        <p className="user-info">Dr. Suman Poudel</p>
        <p className="user-role">General Physician</p>
        <ul className="nav-menu">
          <li onClick={() => setActivePage('dashboard')} className={activePage === 'dashboard' ? 'active' : ''}>
            Dashboard
          </li>
          <li onClick={() => setActivePage('appointments')} className={activePage === 'appointments' ? 'active' : ''}>
            Appointments
          </li>
          <li onClick={() => setActivePage('patients')} className={activePage === 'patients' ? 'active' : ''}>
            Patient Records
          </li>
          <li onClick={() => setActivePage('prescriptions')} className={activePage === 'prescriptions' ? 'active' : ''}>
            Prescriptions
          </li>
          <li onClick={() => setActivePage('lab')} className={activePage === 'lab' ? 'active' : ''}>
            Lab Reports
          </li>
          <li onClick={() => setActivePage('analytics')} className={activePage === 'analytics' ? 'active' : ''}>
  Analytics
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
            <h1>Welcome, Dr. Suman Poudel</h1>
            
            <div className="dashboard-grid">
              <div className="card">
                <h3>Today's Appointments</h3>
                <p className="stat-number">8</p>
              </div>
              <div className="card">
                <h3>Pending Consultations</h3>
                <p className="stat-number">3</p>
              </div>
              <div className="card">
                <h3>Reports to Review</h3>
                <p className="stat-number">5</p>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="card">
                <h3>Patient Queue</h3>
                <div className="patient-queue-item">
                  <p><strong>Ram Bahadur Thapa</strong></p>
                  <p>Time: 10:00 AM</p>
                  <p>Type: General Consultation</p>
                  <button className="btn-primary">Start Consultation</button>
                </div>
                <div className="patient-queue-item">
                  <p><strong>Sita Karki</strong></p>
                  <p>Time: 10:30 AM</p>
                  <p>Type: Follow-up</p>
                  <button className="btn-primary">Start Consultation</button>
                </div>
                <div className="patient-queue-item">
                  <p><strong>Hari Prasad Sharma</strong></p>
                  <p>Time: 11:00 AM</p>
                  <p>Type: New Patient</p>
                  <button className="btn-primary">Start Consultation</button>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('appointments')}>
                  View All Appointments
                </button>
              </div>

              <div className="card">
                <h3>Quick Actions</h3>
                <button className="action-btn" onClick={() => setActivePage('patients')}>
                  View Patient EMR
                </button>
                <button className="action-btn" onClick={() => setActivePage('prescriptions')}>
                  Write Prescription
                </button>
                <button className="action-btn" onClick={() => setActivePage('appointments')}>
                  Schedule Follow-up
                </button>
              </div>

              <div className="card">
                <h3>Recent Consultations</h3>
                <div className="consultation-item">
                  <p><strong>Ram Bahadur Thapa</strong></p>
                  <p>Date: 15 Dec 2025</p>
                  <p>Diagnosis: Common Cold</p>
                </div>
                <div className="consultation-item">
                  <p><strong>Nirmala Adhikari</strong></p>
                  <p>Date: 15 Dec 2025</p>
                  <p>Diagnosis: Hypertension Review</p>
                </div>
                <div className="consultation-item">
                  <p><strong>Bikash Gautam</strong></p>
                  <p>Date: 14 Dec 2025</p>
                  <p>Diagnosis: Allergic Rhinitis</p>
                </div>
              </div>

              <div className="card">
                <h3>Pending Lab Reports</h3>
                <div className="report-item">
                  <p><strong>Ram Bahadur Thapa - CBC</strong></p>
                  <p>Ordered: 15 Dec 2025</p>
                  <p>Status: Processing</p>
                </div>
                <div className="report-item">
                  <p><strong>Sita Karki - Lipid Profile</strong></p>
                  <p>Ordered: 14 Dec 2025</p>
                  <p>Status: Ready to Review</p>
                  <button className="btn-secondary">Review</button>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('lab')}>
                  View All Reports
                </button>
              </div>
            </div>
          </div>
        )}

        {activePage === 'appointments' && <AppointmentPage role="doctor" />}
        {activePage === 'patients' && <EMRPage role="doctor" />}
        {activePage === 'prescriptions' && <PharmacyPage role="doctor" />}
        {activePage === 'lab' && <LabPage role="doctor" />}
        {activePage === 'analytics' && <AnalyticsPage role="doctor" />}
        {activePage === 'calendar' && <CalendarView role="doctor" />}
      </main>
    </div>
  )
}

export default DoctorDashboard
