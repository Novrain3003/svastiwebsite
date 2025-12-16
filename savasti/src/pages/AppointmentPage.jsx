import { useState } from 'react'

function AppointmentPage({ role }) {
  const [view, setView] = useState('list')

  return (
    <div className="page-container">
      <h1>Appointments</h1>
      
      <div className="page-actions">
        <button onClick={() => setView('list')} className={view === 'list' ? 'btn-active' : 'btn-secondary'}>
          My Appointments
        </button>
        <button onClick={() => setView('book')} className={view === 'book' ? 'btn-active' : 'btn-secondary'}>
          Book New
        </button>
      </div>

      {view === 'list' && (
        <div className="appointments-list">
          <div className="appointment-card">
            <div className="appointment-header">
              <h3>Dr. Sarah Smith - General Physician</h3>
              <span className="status-badge upcoming">Upcoming</span>
            </div>
            <p><strong>Date:</strong> 20 Dec 2025</p>
            <p><strong>Time:</strong> 10:00 AM</p>
            <p><strong>Type:</strong> General Consultation</p>
            <p><strong>Mode:</strong> Video Call</p>
            <div className="appointment-actions">
              <button className="btn-primary">Join Call</button>
              <button className="btn-secondary">Reschedule</button>
              <button className="btn-danger">Cancel</button>
            </div>
          </div>

          <div className="appointment-card">
            <div className="appointment-header">
              <h3>Dr. Mike Johnson - Cardiologist</h3>
              <span className="status-badge upcoming">Upcoming</span>
            </div>
            <p><strong>Date:</strong> 22 Dec 2025</p>
            <p><strong>Time:</strong> 3:00 PM</p>
            <p><strong>Type:</strong> Follow-up</p>
            <p><strong>Mode:</strong> In-Person</p>
            <div className="appointment-actions">
              <button className="btn-secondary">Reschedule</button>
              <button className="btn-danger">Cancel</button>
            </div>
          </div>

          <div className="appointment-card">
            <div className="appointment-header">
              <h3>Dr. Emily Brown - Dermatologist</h3>
              <span className="status-badge completed">Completed</span>
            </div>
            <p><strong>Date:</strong> 10 Dec 2025</p>
            <p><strong>Time:</strong> 11:00 AM</p>
            <p><strong>Type:</strong> Consultation</p>
            <p><strong>Mode:</strong> Video Call</p>
          </div>
        </div>
      )}

      {view === 'book' && (
        <div className="booking-form">
          <h2>Book New Appointment</h2>
          <form>
            <div className="form-group">
              <label>Select Specialty</label>
              <select>
                <option>General Physician</option>
                <option>Cardiologist</option>
                <option>Dermatologist</option>
                <option>Pediatrician</option>
                <option>Orthopedic</option>
              </select>
            </div>

            <div className="form-group">
              <label>Select Doctor</label>
              <select>
                <option>Dr. Sarah Smith</option>
                <option>Dr. Mike Johnson</option>
                <option>Dr. Emily Brown</option>
              </select>
            </div>

            <div className="form-group">
              <label>Select Date</label>
              <input type="date" />
            </div>

            <div className="form-group">
              <label>Select Time Slot</label>
              <div className="time-slots">
                <button type="button" className="time-slot">9:00 AM</button>
                <button type="button" className="time-slot">10:00 AM</button>
                <button type="button" className="time-slot">11:00 AM</button>
                <button type="button" className="time-slot">2:00 PM</button>
                <button type="button" className="time-slot">3:00 PM</button>
              </div>
            </div>

            <div className="form-group">
              <label>Consultation Mode</label>
              <select>
                <option>Video Call</option>
                <option>In-Person</option>
                <option>Phone Call</option>
              </select>
            </div>

            <div className="form-group">
              <label>Reason for Visit</label>
              <textarea rows="4" placeholder="Describe your symptoms or reason for consultation"></textarea>
            </div>

            <button type="submit" className="btn-primary">Book Appointment</button>
          </form>
        </div>
      )}
    </div>
  )
}

export default AppointmentPage