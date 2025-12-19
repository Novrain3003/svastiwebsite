import { useState } from 'react'
import CalendarView from './CalendarView'

function NurseDashboard({ onLogout }) {
  const [activePage, setActivePage] = useState('dashboard')
  const [selectedPatient, setSelectedPatient] = useState(null)

  return (
    <div className="dashboard-container">
      <nav className="sidebar">
        <h2>Svasti</h2>
        <p className="user-info">Nurse: Sunita Regmi</p>
        <ul className="nav-menu">
          <li onClick={() => setActivePage('dashboard')} className={activePage === 'dashboard' ? 'active' : ''}>
            Dashboard
          </li>
          <li onClick={() => setActivePage('patients')} className={activePage === 'patients' ? 'active' : ''}>
            Assigned Patients
          </li>
          <li onClick={() => setActivePage('vitals')} className={activePage === 'vitals' ? 'active' : ''}>
            Enter Vitals
          </li>
          <li onClick={() => setActivePage('tasks')} className={activePage === 'tasks' ? 'active' : ''}>
            Today's Tasks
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
            <h1>Welcome, Nurse Sunita Regmi</h1>
            
            <div className="dashboard-grid">
              <div className="card">
                <h3>Assigned Patients</h3>
                <p className="stat-number">12</p>
              </div>
              <div className="card">
                <h3>Pending Vitals</h3>
                <p className="stat-number">5</p>
              </div>
              <div className="card">
                <h3>Tasks Completed</h3>
                <p className="stat-number">8/15</p>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="card">
                <h3>Assigned Patients List</h3>
                <div className="patient-item">
                  <p><strong>Suresh Tiwari</strong></p>
                  <p>Room: 101 | Bed: A</p>
                  <p>Doctor: Dr. Sara Rai</p>
                  <button className="btn-primary" onClick={() => { setSelectedPatient('John Doe'); setActivePage('vitals'); }}>
                    Enter Vitals
                  </button>
                </div>
                <div className="patient-item">
                  <p><strong>Manoj Rana</strong></p>
                  <p>Room: 102 | Bed: B</p>
                  <p>Doctor: Dr. Arjun Rawat</p>
                  <button className="btn-primary" onClick={() => { setSelectedPatient('Mary Johnson'); setActivePage('vitals'); }}>
                    Enter Vitals
                  </button>
                </div>
                <div className="patient-item">
                  <p><strong>Pooja Joshi</strong></p>
                  <p>Room: 103 | Bed: C</p>
                  <p>Doctor: Dr. Sara Rai</p>
                  <button className="btn-primary" onClick={() => { setSelectedPatient('Robert Brown'); setActivePage('vitals'); }}>
                    Enter Vitals
                  </button>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('patients')}>
                  View All Patients
                </button>
              </div>

              <div className="card">
                <h3>Today's Tasks</h3>
                <div className="task-item">
                  <input type="checkbox" />
                  <label>Administer medication to Suresh Tiwari - 10:00 AM</label>
                </div>
                <div className="task-item">
                  <input type="checkbox" checked readOnly />
                  <label>Record vitals for Nabin Ghimire - 9:00 AM</label>
                </div>
                <div className="task-item">
                  <input type="checkbox" />
                  <label>Prepare Pooja Joshi for X-Ray - 11:00 AM</label>
                </div>
                <div className="task-item">
                  <input type="checkbox" />
                  <label>Update patient status for Manoj Rana - 12:00 PM</label>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('tasks')}>
                  View All Tasks
                </button>
              </div>

              <div className="card">
                <h3>Doctor Instructions</h3>
                <div className="instruction-item">
                  <p><strong>Dr. Sara Rai</strong></p>
                  <p>Patient: Suresh Tiwari</p>
                  <p>Instruction: Monitor BP every 2 hours</p>
                </div>
                <div className="instruction-item">
                  <p><strong>Dr. Arjun Rawat</strong></p>
                  <p>Patient: Ritu Bista</p>
                  <p>Instruction: Ensure fasting before blood test</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === 'patients' && (
          <div className="page-container">
            <h1>Assigned Patients</h1>
            
            <div className="patients-list">
              <div className="patient-card card">
                <h3>John Doe</h3>
                <p><strong>Age:</strong> 35 years</p>
                <p><strong>Room:</strong> 101 | <strong>Bed:</strong> A</p>
                <p><strong>Assigned Doctor:</strong> Dr. Sara Rai</p>
                <p><strong>Admission Date:</strong> 14 Dec 2025</p>
                <p><strong>Diagnosis:</strong> Common Cold</p>
                <p><strong>Last Vitals:</strong> 15 Dec 2025, 9:00 AM</p>
                <div className="patient-actions">
                  <button className="btn-primary" onClick={() => { setSelectedPatient('John Doe'); setActivePage('vitals'); }}>
                    Enter Vitals
                  </button>
                  <button className="btn-secondary">View History</button>
                </div>
              </div>

              <div className="patient-card card">
                <h3>Milan Lama</h3>
                <p><strong>Age:</strong> 42 years</p>
                <p><strong>Room:</strong> 102 | <strong>Bed:</strong> B</p>
                <p><strong>Assigned Doctor:</strong> Dr. Arjun Rawat</p>
                <p><strong>Admission Date:</strong> 13 Dec 2025</p>
                <p><strong>Diagnosis:</strong> Hypertension Monitoring</p>
                <p><strong>Last Vitals:</strong> 16 Dec 2025, 9:00 AM</p>
                <div className="patient-actions">
                  <button className="btn-primary" onClick={() => { setSelectedPatient('Mary Johnson'); setActivePage('vitals'); }}>
                    Enter Vitals
                  </button>
                  <button className="btn-secondary">View History</button>
                </div>
              </div>

              <div className="patient-card card">
                <h3>Rahul Shah</h3>
                <p><strong>Age:</strong> 28 years</p>
                <p><strong>Room:</strong> 103 | <strong>Bed:</strong> C</p>
                <p><strong>Assigned Doctor:</strong> Dr. Sara Rai</p>
                <p><strong>Admission Date:</strong> 15 Dec 2025</p>
                <p><strong>Diagnosis:</strong> Observation Post Surgery</p>
                <p><strong>Last Vitals:</strong> 16 Dec 2025, 8:00 AM</p>
                <div className="patient-actions">
                  <button className="btn-primary" onClick={() => { setSelectedPatient('Robert Brown'); setActivePage('vitals'); }}>
                    Enter Vitals
                  </button>
                  <button className="btn-secondary">View History</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === 'vitals' && (
          <div className="page-container">
            <h1>Enter Patient Vitals</h1>
            
            <div className="vitals-form card">
              <h2>Patient: {selectedPatient || 'Select Patient'}</h2>
              
              <form>
                <div className="form-row">
                  <div className="form-group">
                    <label>Blood Pressure (Systolic)</label>
                    <input type="number" placeholder="e.g., 120" />
                    <span>mmHg</span>
                  </div>
                  <div className="form-group">
                    <label>Blood Pressure (Diastolic)</label>
                    <input type="number" placeholder="e.g., 80" />
                    <span>mmHg</span>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Temperature</label>
                    <input type="number" step="0.1" placeholder="e.g., 98.6" />
                    <span>°F</span>
                  </div>
                  <div className="form-group">
                    <label>Pulse Rate</label>
                    <input type="number" placeholder="e.g., 72" />
                    <span>bpm</span>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Respiratory Rate</label>
                    <input type="number" placeholder="e.g., 16" />
                    <span>breaths/min</span>
                  </div>
                  <div className="form-group">
                    <label>Oxygen Saturation (SpO2)</label>
                    <input type="number" placeholder="e.g., 98" />
                    <span>%</span>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Weight</label>
                    <input type="number" step="0.1" placeholder="e.g., 70" />
                    <span>kg</span>
                  </div>
                  <div className="form-group">
                    <label>Height</label>
                    <input type="number" placeholder="e.g., 170" />
                    <span>cm</span>
                  </div>
                </div>

                <div className="form-group">
                  <label>Blood Sugar Level</label>
                  <input type="number" placeholder="e.g., 100" />
                  <span>mg/dL</span>
                </div>

                <div className="form-group">
                  <label>Pain Level (0-10)</label>
                  <input type="number" min="0" max="10" placeholder="0 = No Pain, 10 = Severe" />
                </div>

                <div className="form-group">
                  <label>Additional Notes</label>
                  <textarea rows="4" placeholder="Any observations or patient complaints"></textarea>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-primary">Save Vitals</button>
                  <button type="button" className="btn-secondary" onClick={() => setActivePage('dashboard')}>Cancel</button>
                </div>
              </form>
            </div>

            <div className="vitals-history card">
              <h2>Recent Vitals History</h2>
              <div className="vitals-record">
                <p><strong>Date:</strong> 16 Dec 2025, 9:00 AM</p>
                <p>BP: 120/80 mmHg | Temp: 98.6°F | Pulse: 72 bpm</p>
                <p>SpO2: 98% | Weight: 70 kg</p>
              </div>
              <div className="vitals-record">
                <p><strong>Date:</strong> 15 Dec 2025, 9:00 AM</p>
                <p>BP: 118/78 mmHg | Temp: 98.4°F | Pulse: 70 bpm</p>
                <p>SpO2: 99% | Weight: 70.5 kg</p>
              </div>
            </div>
          </div>
        )}

        {activePage === 'tasks' && (
          <div className="page-container">
            <h1>Today's Tasks</h1>
            
            <div className="tasks-list">
              <div className="task-card card">
                <div className="task-header">
                  <input type="checkbox" />
                  <h3>Administer Medication</h3>
                  <span className="status-badge pending">Pending</span>
                </div>
                <p><strong>Patient:</strong> Lila Aryal</p>
                <p><strong>Medication:</strong> Paracetamol 500mg</p>
                <p><strong>Time:</strong> 10:00 AM</p>
                <p><strong>Instruction:</strong> After meals</p>
                <button className="btn-primary">Mark Complete</button>
              </div>

              <div className="task-card card">
                <div className="task-header">
                  <input type="checkbox" checked readOnly />
                  <h3>Record Vitals</h3>
                  <span className="status-badge completed">Completed</span>
                </div>
                <p><strong>Patient:</strong> Abishek Thapa</p>
                <p><strong>Time:</strong> 9:00 AM</p>
                <p><strong>Completed at:</strong> 9:05 AM</p>
              </div>

              <div className="task-card card">
                <div className="task-header">
                  <input type="checkbox" />
                  <h3>Prepare for X-Ray</h3>
                  <span className="status-badge pending">Pending</span>
                </div>
                <p><strong>Patient:</strong> Aayush Pachhai</p>
                <p><strong>Time:</strong> 11:00 AM</p>
                <p><strong>Instruction:</strong> Ensure patient is fasting</p>
                <button className="btn-primary">Mark Complete</button>
              </div>

              <div className="task-card card">
                <div className="task-header">
                  <input type="checkbox" />
                  <h3>Update Patient Status</h3>
                  <span className="status-badge pending">Pending</span>
                </div>
                <p><strong>Patient:</strong> Aanchal Sharma</p>
                <p><strong>Time:</strong> 12:00 PM</p>
                <p><strong>Instruction:</strong> Update progress notes</p>
                <button className="btn-primary">Mark Complete</button>
              </div>

              <div className="task-card card">
                <div className="task-header">
                  <input type="checkbox" />
                  <h3>Wound Dressing</h3>
                  <span className="status-badge pending">Pending</span>
                </div>
                <p><strong>Patient:</strong> Apeksha Gurung</p>
                <p><strong>Time:</strong> 2:00 PM</p>
                <p><strong>Instruction:</strong> Clean and redress surgical wound</p>
                <button className="btn-primary">Mark Complete</button>
              </div>
            </div>
          </div>
        )}
         {activePage === 'calendar' && <CalendarView role="nurse" />}
        {activePage === 'notifications' && <NotificationsPage role="nurse" />}
      </main>
    </div>
  )
}

export default NurseDashboard