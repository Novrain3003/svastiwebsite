import { useState } from 'react'
import NotificationPages from './NotificationPages'
import CalendarView from './CalendarView'

function CounselorDashboard({ onLogout }) {
  const [activePage, setActivePage] = useState('dashboard')
  const [selectedSession, setSelectedSession] = useState(null)

  return (
    <div className="dashboard-container">
      <nav className="sidebar">
        <h2>Svasti</h2>
        <p className="user-info">Counselor: Rashmi Giri</p>
        <p className="user-role">Stress & Anxiety Specialist</p>
        <ul className="nav-menu">
          <li onClick={() => setActivePage('dashboard')} className={activePage === 'dashboard' ? 'active' : ''}>
            Dashboard
          </li>
          <li onClick={() => setActivePage('sessions')} className={activePage === 'sessions' ? 'active' : ''}>
            My Sessions
          </li>
          <li onClick={() => setActivePage('patients')} className={activePage === 'patients' ? 'active' : ''}>
            Patient List
          </li>
          <li onClick={() => setActivePage('schedule')} className={activePage === 'schedule' ? 'active' : ''}>
            Schedule
          </li>
          <li onClick={() => setActivePage('notes')} className={activePage === 'notes' ? 'active' : ''}>
            Session Notes
          </li>
          <li onClick={() => setActivePage('analytics')} className={activePage === 'analytics' ? 'active' : ''}>
  Analytics
</li>
<li onClick={() => setActivePage('calendar')} className={activePage === 'calendar' ? 'active' : ''}>
  Calendar
</li>
<li onClick={() => setActivePage('notifications')} className={activePage === 'notifications' ? 'active' : ''}>
  Notifications
</li>
        </ul>
        <button onClick={onLogout} className="logout-btn">Logout</button>
      </nav>

      <main className="main-content">
        {activePage === 'dashboard' && (
          <div>
            <h1>Welcome, Counselor Rashmi Giri</h1>
            
            <div className="dashboard-grid">
              <div className="card">
                <h3>Today's Sessions</h3>
                <p className="stat-number">5</p>
              </div>
              <div className="card">
                <h3>Upcoming This Week</h3>
                <p className="stat-number">12</p>
              </div>
              <div className="card">
                <h3>Active Patients</h3>
                <p className="stat-number">28</p>
              </div>
              <div className="card">
                <h3>Completed This Month</h3>
                <p className="stat-number">45</p>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="card">
                <h3>Today's Schedule</h3>
                <div className="session-queue-item">
                  <p><strong>Laxman Dangi</strong></p>
                  <p>Time: 10:00 AM - 11:00 AM</p>
                  <p>Type: Follow-up Session</p>
                  <p>Mode: Video Call</p>
                  <button className="btn-primary" onClick={() => { setSelectedSession('Laxman Dangi'); setActivePage('sessions'); }}>
                    Start Session
                  </button>
                </div>
                <div className="session-queue-item">
                  <p><strong>Samir Katuwal</strong></p>
                  <p>Time: 2:00 PM - 3:00 PM</p>
                  <p>Type: Initial Consultation</p>
                  <p>Mode: In-Person</p>
                  <button className="btn-primary" onClick={() => { setSelectedSession('Samir Katuwal'); setActivePage('sessions'); }}>
                    Start Session
                  </button>
                </div>
                <div className="session-queue-item">
                  <p><strong>Rabin Bista</strong></p>
                  <p>Time: 4:00 PM - 5:00 PM</p>
                  <p>Type: Follow-up Session</p>
                  <p>Mode: Video Call</p>
                  <button className="btn-primary" onClick={() => { setSelectedSession('Rabin Bista'); setActivePage('sessions'); }}>
                    Start Session
                  </button>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('sessions')}>
                  View All Sessions
                </button>
              </div>

              <div className="card">
                <h3>Quick Actions</h3>
                <button className="action-btn" onClick={() => setActivePage('schedule')}>
                  Schedule Session
                </button>
                <button className="action-btn" onClick={() => setActivePage('notes')}>
                  Add Session Notes
                </button>
                <button className="action-btn" onClick={() => setActivePage('patients')}>
                  View Patient History
                </button>
              </div>

              <div className="card">
                <h3>Recent Sessions</h3>
                <div className="session-item">
                  <p><strong>Manish Chaudhary</strong></p>
                  <p>Date: 15 Dec 2025</p>
                  <p>Focus: Work Stress Management</p>
                </div>
                <div className="session-item">
                  <p><strong>Samir Katuwal</strong></p>
                  <p>Date: 14 Dec 2025</p>
                  <p>Focus: Anxiety Coping Strategies</p>
                </div>
                <div className="session-item">
                  <p><strong>Laxman Dangi</strong></p>
                  <p>Date: 13 Dec 2025</p>
                  <p>Focus: Sleep Issues</p>
                </div>
              </div>

              <div className="card">
                <h3>Pending Follow-ups</h3>
                <div className="followup-item">
                  <p><strong>Manish Chaudhary</strong></p>
                  <p>Last Session: 10 Dec 2025</p>
                  <p>Next: 18 Dec 2025</p>
                  <button className="btn-secondary">Reschedule</button>
                </div>
                <div className="followup-item">
                  <p><strong>Samir Katuwal</strong></p>
                  <p>Last Session: 08 Dec 2025</p>
                  <p>Next: To be scheduled</p>
                  <button className="btn-secondary">Schedule</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === 'sessions' && (
          <div className="page-container">
            <h1>Counseling Sessions</h1>
            
            <div className="sessions-list">
              <div className="session-card card">
                <div className="session-header">
                  <h3>Suresh Thapa - Follow-up Session</h3>
                  <span className="status-badge upcoming">Today</span>
                </div>
                <p><strong>Patient ID:</strong> PAT-001</p>
                <p><strong>Date:</strong> 16 Dec 2025</p>
                <p><strong>Time:</strong> 10:00 AM - 11:00 AM</p>
                <p><strong>Mode:</strong> Video Call</p>
                <p><strong>Session Number:</strong> 5</p>
                <p><strong>Focus Area:</strong> Stress Management</p>
                <p><strong>Previous Notes:</strong> Patient showing improvement in coping mechanisms. Continue with relaxation techniques.</p>
                <div className="session-actions">
                  <button className="btn-primary">Start Session</button>
                  <button className="btn-secondary">View History</button>
                  <button className="btn-secondary">Reschedule</button>
                </div>
              </div>

              <div className="session-card card">
                <div className="session-header">
                  <h3>Laxman Dangi - Initial Consultation</h3>
                  <span className="status-badge upcoming">Today</span>
                </div>
                <p><strong>Patient ID:</strong> PAT-004</p>
                <p><strong>Date:</strong> 16 Dec 2025</p>
                <p><strong>Time:</strong> 2:00 PM - 3:00 PM</p>
                <p><strong>Mode:</strong> In-Person</p>
                <p><strong>Session Number:</strong> 1</p>
                <p><strong>Reason:</strong> Work-related stress and anxiety</p>
                <p><strong>Referred by:</strong> Dr. Suman Poudel</p>
                <div className="session-actions">
                  <button className="btn-primary">Start Session</button>
                  <button className="btn-secondary">View Referral</button>
                </div>
              </div>

              <div className="session-card card">
                <div className="session-header">
                  <h3>Rabin Bista - Follow-up Session</h3>
                  <span className="status-badge upcoming">Today</span>
                </div>
                <p><strong>Patient ID:</strong> PAT-003</p>
                <p><strong>Date:</strong> 16 Dec 2025</p>
                <p><strong>Time:</strong> 4:00 PM - 5:00 PM</p>
                <p><strong>Mode:</strong> Video Call</p>
                <p><strong>Session Number:</strong> 3</p>
                <p><strong>Focus Area:</strong> Anxiety Management</p>
                <p><strong>Previous Notes:</strong> Practicing breathing exercises. Some improvement noted.</p>
                <div className="session-actions">
                  <button className="btn-primary">Start Session</button>
                  <button className="btn-secondary">View History</button>
                  <button className="btn-secondary">Reschedule</button>
                </div>
              </div>

              <div className="session-card card">
                <div className="session-header">
                  <h3>Mina Karki - Follow-up Session</h3>
                  <span className="status-badge completed">Completed</span>
                </div>
                <p><strong>Patient ID:</strong> PAT-002</p>
                <p><strong>Date:</strong> 15 Dec 2025</p>
                <p><strong>Time:</strong> 3:00 PM - 4:00 PM</p>
                <p><strong>Mode:</strong> Video Call</p>
                <p><strong>Session Number:</strong> 4</p>
                <p><strong>Notes Added:</strong> Yes</p>
                <div className="session-actions">
                  <button className="btn-secondary">View Notes</button>
                  <button className="btn-secondary">Schedule Next</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === 'patients' && (
          <div className="page-container">
            <h1>Patient List</h1>
            
            <div className="patients-list">
              <div className="patient-card card">
                <h3>Suresh Thapa</h3>
                <p><strong>Patient ID:</strong> PAT-001</p>
                <p><strong>Age:</strong> 35 years</p>
                <p><strong>First Session:</strong> 01 Nov 2025</p>
                <p><strong>Total Sessions:</strong> 4 completed</p>
                <p><strong>Focus Area:</strong> Work Stress, Time Management</p>
                <p><strong>Progress:</strong> Showing steady improvement</p>
                <p><strong>Next Session:</strong> 16 Dec 2025, 10:00 AM</p>
                <div className="patient-actions">
                  <button className="btn-primary">View Full History</button>
                  <button className="btn-secondary">Schedule Session</button>
                </div>
              </div>

              <div className="patient-card card">
                <h3>Mina Karki</h3>
                <p><strong>Patient ID:</strong> PAT-002</p>
                <p><strong>Age:</strong> 42 years</p>
                <p><strong>First Session:</strong> 15 Nov 2025</p>
                <p><strong>Total Sessions:</strong> 4 completed</p>
                <p><strong>Focus Area:</strong> Anxiety, Sleep Issues</p>
                <p><strong>Progress:</strong> Moderate improvement</p>
                <p><strong>Next Session:</strong> To be scheduled</p>
                <div className="patient-actions">
                  <button className="btn-primary">View Full History</button>
                  <button className="btn-secondary">Schedule Session</button>
                </div>
              </div>

              <div className="patient-card card">
                <h3>Rabin Bista</h3>
                <p><strong>Patient ID:</strong> PAT-003</p>
                <p><strong>Age:</strong> 28 years</p>
                <p><strong>First Session:</strong> 01 Dec 2025</p>
                <p><strong>Total Sessions:</strong> 2 completed</p>
                <p><strong>Focus Area:</strong> Social Anxiety</p>
                <p><strong>Progress:</strong> Early stages, engaging well</p>
                <p><strong>Next Session:</strong> 16 Dec 2025, 4:00 PM</p>
                <div className="patient-actions">
                  <button className="btn-primary">View Full History</button>
                  <button className="btn-secondary">Schedule Session</button>
                </div>
              </div>

              <div className="patient-card card">
                <h3>Anita Gurung</h3>
                <p><strong>Patient ID:</strong> PAT-004</p>
                <p><strong>Age:</strong> 31 years</p>
                <p><strong>First Session:</strong> 16 Dec 2025 (Today)</p>
                <p><strong>Total Sessions:</strong> 0 completed</p>
                <p><strong>Focus Area:</strong> Work Stress</p>
                <p><strong>Progress:</strong> New patient</p>
                <p><strong>Next Session:</strong> 16 Dec 2025, 2:00 PM</p>
                <div className="patient-actions">
                  <button className="btn-secondary">View Referral</button>
                </div>
              </div>
            </div>
          </div>
        )}
        {activePage === 'calendar' && <CalendarView role="counselor" />}
{activePage === 'notifications' && <NotificationsPage role="counselor" />}
      </main>
    </div>
  )
}

export default CounselorDashboard
