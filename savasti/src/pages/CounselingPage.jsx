import { useState } from 'react'

function CounselingPage({ role }) {
  const [view, setView] = useState('sessions')

  return (
    <div className="page-container">
      <h1>Counseling Services</h1>

      <div className="page-actions">
        <button onClick={() => setView('sessions')} className={view === 'sessions' ? 'btn-active' : 'btn-secondary'}>
          My Sessions
        </button>
        <button onClick={() => setView('counselors')} className={view === 'counselors' ? 'btn-active' : 'btn-secondary'}>
          Find Counselor
        </button>
      </div>

      {view === 'sessions' && (
        <div className="sessions-list">
          <div className="session-card card">
            <div className="session-header">
              <h3>Upcoming Session</h3>
              <span className="status-badge upcoming">Scheduled</span>
            </div>
            <p><strong>Counselor:</strong> Jane Doe</p>
            <p><strong>Specialty:</strong> Stress Management</p>
            <p><strong>Date:</strong> 18 Dec 2025</p>
            <p><strong>Time:</strong> 2:00 PM</p>
            <p><strong>Mode:</strong> Video Call</p>
            <p><strong>Session Type:</strong> Follow-up</p>
            <div className="session-actions">
              <button className="btn-primary">Join Session</button>
              <button className="btn-secondary">Reschedule</button>
              <button className="btn-danger">Cancel</button>
            </div>
          </div>

          <div className="session-card card">
            <div className="session-header">
              <h3>Past Session</h3>
              <span className="status-badge completed">Completed</span>
            </div>
            <p><strong>Counselor:</strong> Jane Doe</p>
            <p><strong>Specialty:</strong> Stress Management</p>
            <p><strong>Date:</strong> 11 Dec 2025</p>
            <p><strong>Time:</strong> 2:00 PM</p>
            <p><strong>Session Type:</strong> Initial Consultation</p>
            <p><strong>Notes:</strong> Discussed coping strategies for work stress</p>
            <button className="btn-secondary">View Details</button>
          </div>

          <div className="session-card card">
            <div className="session-header">
              <h3>Past Session</h3>
              <span className="status-badge completed">Completed</span>
            </div>
            <p><strong>Counselor:</strong> John Smith</p>
            <p><strong>Specialty:</strong> Anxiety Management</p>
            <p><strong>Date:</strong> 05 Dec 2025</p>
            <p><strong>Time:</strong> 4:00 PM</p>
            <p><strong>Session Type:</strong> Follow-up</p>
            <button className="btn-secondary">View Details</button>
          </div>
        </div>
      )}

      {view === 'counselors' && (
        <div className="counselors-list">
          <div className="counselor-card card">
            <h3>Jane Doe</h3>
            <p><strong>Specialty:</strong> Stress Management, Work-Life Balance</p>
            <p><strong>Experience:</strong> 8 years</p>
            <p><strong>Available Days:</strong> Mon, Wed, Fri</p>
            <p><strong>Session Fee:</strong> ₹1500</p>
            <button className="btn-primary">Book Session</button>
            <button className="btn-secondary">View Profile</button>
          </div>

          <div className="counselor-card card">
            <h3>John Smith</h3>
            <p><strong>Specialty:</strong> Anxiety, Depression</p>
            <p><strong>Experience:</strong> 12 years</p>
            <p><strong>Available Days:</strong> Tue, Thu, Sat</p>
            <p><strong>Session Fee:</strong> ₹2000</p>
            <button className="btn-primary">Book Session</button>
            <button className="btn-secondary">View Profile</button>
          </div>

          <div className="counselor-card card">
            <h3>Sarah Williams</h3>
            <p><strong>Specialty:</strong> Relationship Counseling</p>
            <p><strong>Experience:</strong> 10 years</p>
            <p><strong>Available Days:</strong> Mon, Tue, Thu</p>
            <p><strong>Session Fee:</strong> ₹1800</p>
            <button className="btn-primary">Book Session</button>
            <button className="btn-secondary">View Profile</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default CounselingPage