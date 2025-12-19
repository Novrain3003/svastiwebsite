import { useState } from 'react'

function CalendarView({ role }) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December']
  
  const daysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const firstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

 const getEventsForDate = (day) => {
  // Use current month and year from calendar view
  const month = currentDate.getMonth()
  const year = currentDate.getFullYear()
  
  if (role === 'patient') {
    // Show events for current month being viewed
    if (day === 20) return [{ time: '10:00 AM', title: 'Dr. Sarah Smith - General Consultation', type: 'appointment' }]
    if (day === 22) return [{ time: '3:00 PM', title: 'Dr. Mike Johnson - Follow-up', type: 'appointment' }]
    if (day === 18) return [{ time: '2:00 PM', title: 'Counseling Session with Jane Doe', type: 'counseling' }]
    return []
  }

  if (role === 'doctor') {
    if (day === 20) return [
      { time: '10:00 AM', title: 'John Doe - General Consultation', type: 'appointment' },
      { time: '11:00 AM', title: 'Mary Johnson - Follow-up', type: 'appointment' },
      { time: '2:00 PM', title: 'Robert Brown - New Patient', type: 'appointment' }
    ]
    if (day === 21) return [
      { time: '9:00 AM', title: 'Emma Wilson - Check-up', type: 'appointment' },
      { time: '10:30 AM', title: 'Michael Davis - Consultation', type: 'appointment' }
    ]
    if (day === 22) return [
      { time: '10:00 AM', title: 'Sarah Williams - Follow-up', type: 'appointment' }
    ]
    return []
  }

  if (role === 'nurse') {
    if (day === 20) return [
      { time: '9:00 AM', title: 'Record vitals - John Doe', type: 'task' },
      { time: '11:00 AM', title: 'Medication - Mary Johnson', type: 'task' }
    ]
    if (day === 21) return [
      { time: '8:30 AM', title: 'Pre-op preparation - Robert Brown', type: 'task' }
    ]
    return []
  }

  if (role === 'counselor') {
    if (day === 20) return [
      { time: '10:00 AM', title: 'John Doe - Stress Management', type: 'session' },
      { time: '2:00 PM', title: 'Emma Wilson - Initial Consultation', type: 'session' }
    ]
    if (day === 21) return [
      { time: '11:00 AM', title: 'Mary Johnson - Follow-up', type: 'session' }
    ]
    if (day === 22) return [
      { time: '3:00 PM', title: 'Robert Brown - Anxiety Session', type: 'session' }
    ]
    return []
  }

  return []
}

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
    setSelectedDate(null)
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
    setSelectedDate(null)
  }

  const goToToday = () => {
    setCurrentDate(new Date())
    setSelectedDate(null)
  }

  const renderCalendarDays = () => {
    const days = []
    const totalDays = daysInMonth(currentDate)
    const firstDay = firstDayOfMonth(currentDate)
    const today = new Date()
    const isCurrentMonth = today.getMonth() === currentDate.getMonth() && 
                          today.getFullYear() === currentDate.getFullYear()

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>)
    }

    for (let day = 1; day <= totalDays; day++) {
      const events = getEventsForDate(day)
      const isToday = isCurrentMonth && day === today.getDate()
      const isSelected = selectedDate === day
      const hasEvents = events.length > 0

      days.push(
        <div 
          key={day} 
          className={`calendar-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${hasEvents ? 'has-events' : ''}`}
          onClick={() => setSelectedDate(day)}
        >
          <div className="day-number">{day}</div>
          {hasEvents && <div className="event-indicator">{events.length}</div>}
        </div>
      )
    }

    return days
  }

  const selectedEvents = selectedDate ? getEventsForDate(selectedDate) : []

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <h1>Calendar</h1>
        <button className="btn-primary" onClick={goToToday}>Today</button>
      </div>

      <div className="calendar-controls">
        <button className="btn-secondary" onClick={previousMonth}>← Previous</button>
        <h2>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
        <button className="btn-secondary" onClick={nextMonth}>Next →</button>
      </div>

      <div className="calendar-container">
        <div className="calendar-grid">
          <div className="calendar-weekday">Sun</div>
          <div className="calendar-weekday">Mon</div>
          <div className="calendar-weekday">Tue</div>
          <div className="calendar-weekday">Wed</div>
          <div className="calendar-weekday">Thu</div>
          <div className="calendar-weekday">Fri</div>
          <div className="calendar-weekday">Sat</div>
          
          {renderCalendarDays()}
        </div>

        {selectedDate && (
          <div className="calendar-sidebar">
            <h3>Events on {selectedDate} {monthNames[currentDate.getMonth()]}</h3>
            {selectedEvents.length === 0 ? (
              <p className="no-events">No events scheduled</p>
            ) : (
              <div className="events-list">
                {selectedEvents.map((event, index) => (
                  <div key={index} className="event-item">
                    <div className="event-time">{event.time}</div>
                    <div className="event-details">
                      <h4>{event.title}</h4>
                      <span className={`event-type ${event.type}`}>{event.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="calendar-legend">
        <div className="legend-item">
          <div className="legend-dot today-dot"></div>
          <span>Today</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot events-dot"></div>
          <span>Has Events</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot selected-dot"></div>
          <span>Selected</span>
        </div>
      </div>
    </div>
  )
}

export default CalendarView