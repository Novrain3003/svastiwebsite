import { useState } from 'react'

function NotificationsPage({ role }) {
  const [filter, setFilter] = useState('all')

  const getNotificationsForRole = () => {
    if (role === 'patient') {
      return [
        { id: 1, type: 'appointment', title: 'Appointment Reminder', message: 'You have an appointment with Dr. Sarah Smith tomorrow at 10:00 AM', time: '2 hours ago', read: false },
        { id: 2, type: 'lab', title: 'Lab Report Ready', message: 'Your Blood Test report is now available', time: '5 hours ago', read: false },
        { id: 3, type: 'prescription', title: 'Prescription Filled', message: 'Your prescription order #ORD-456 has been dispatched', time: '1 day ago', read: true },
        { id: 4, type: 'appointment', title: 'Appointment Confirmed', message: 'Your appointment with Dr. Mike Johnson on 22 Dec has been confirmed', time: '2 days ago', read: true },
        { id: 5, type: 'counseling', title: 'Counseling Session Reminder', message: 'Upcoming session with Jane Doe on 18 Dec at 2:00 PM', time: '3 days ago', read: true },
      ]
    }

    if (role === 'doctor') {
      return [
        { id: 1, type: 'appointment', title: 'New Appointment Request', message: 'John Doe has requested an appointment for 20 Dec at 10:00 AM', time: '1 hour ago', read: false },
        { id: 2, type: 'lab', title: 'Lab Report Available', message: 'Lab report for Mary Johnson is ready for review', time: '3 hours ago', read: false },
        { id: 3, type: 'appointment', title: 'Appointment Cancelled', message: 'Patient Robert Brown cancelled appointment scheduled for today', time: '6 hours ago', read: true },
        { id: 4, type: 'system', title: 'System Update', message: 'EMR system will undergo maintenance on Sunday', time: '1 day ago', read: true },
      ]
    }

    if (role === 'nurse') {
      return [
        { id: 1, type: 'task', title: 'New Task Assigned', message: 'Record vitals for John Doe in Room 101', time: '30 minutes ago', read: false },
        { id: 2, type: 'task', title: 'Task Reminder', message: 'Medication due for Mary Johnson at 11:00 AM', time: '2 hours ago', read: false },
        { id: 3, type: 'instruction', title: 'Doctor Instruction', message: 'Dr. Sarah Smith: Monitor BP for John Doe every 2 hours', time: '4 hours ago', read: true },
      ]
    }

    if (role === 'lab_technician') {
      return [
        { id: 1, type: 'test', title: 'Urgent Test Request', message: 'Blood Sugar test for Robert Brown marked as urgent', time: '15 minutes ago', read: false },
        { id: 2, type: 'test', title: 'New Test Ordered', message: 'CBC test ordered for John Doe by Dr. Sarah Smith', time: '1 hour ago', read: false },
        { id: 3, type: 'equipment', title: 'Equipment Maintenance', message: 'X-Ray machine scheduled for maintenance tomorrow', time: '5 hours ago', read: true },
        { id: 4, type: 'test', title: 'Test Completed', message: 'Lipid Profile for Emma Wilson processing complete', time: '1 day ago', read: true },
      ]
    }

    if (role === 'pharmacist') {
      return [
        { id: 1, type: 'stock', title: 'Low Stock Alert', message: 'Paracetamol 500mg stock below minimum threshold', time: '1 hour ago', read: false },
        { id: 2, type: 'prescription', title: 'New Prescription', message: 'Prescription #12345 received from Dr. Sarah Smith', time: '2 hours ago', read: false },
        { id: 3, type: 'order', title: 'Order Ready for Pickup', message: 'Order #ORD-457 is ready for patient pickup', time: '4 hours ago', read: true },
        { id: 4, type: 'stock', title: 'Stock Alert', message: 'Amoxicillin 250mg running low', time: '1 day ago', read: true },
      ]
    }

    if (role === 'counselor') {
      return [
        { id: 1, type: 'session', title: 'Session Starting Soon', message: 'Session with John Doe starts in 30 minutes', time: '30 minutes ago', read: false },
        { id: 2, type: 'booking', title: 'New Session Booked', message: 'Emma Wilson booked a session for 16 Dec at 2:00 PM', time: '3 hours ago', read: false },
        { id: 3, type: 'session', title: 'Session Completed', message: 'Session with Mary Johnson completed successfully', time: '1 day ago', read: true },
      ]
    }

    if (role === 'admin') {
      return [
        { id: 1, type: 'user', title: 'New User Registration', message: 'New doctor Dr. Lisa Chen registered in the system', time: '2 hours ago', read: false },
        { id: 2, type: 'system', title: 'System Report', message: 'Daily system report generated successfully', time: '5 hours ago', read: false },
        { id: 3, type: 'module', title: 'Module Status', message: 'Counseling Services module enabled', time: '1 day ago', read: true },
        { id: 4, type: 'audit', title: 'Security Alert', message: 'Multiple failed login attempts detected', time: '2 days ago', read: true },
      ]
    }

    if (role === 'super_admin') {
      return [
        { id: 1, type: 'system', title: 'System Health Alert', message: 'Database response time increased by 15%', time: '1 hour ago', read: false },
        { id: 2, type: 'security', title: 'Security Update', message: 'New security patch available for installation', time: '3 hours ago', read: false },
        { id: 3, type: 'permission', title: 'Permission Change', message: 'Doctor role permissions updated by Admin', time: '6 hours ago', read: true },
        { id: 4, type: 'backup', title: 'Backup Completed', message: 'Daily system backup completed successfully', time: '1 day ago', read: true },
        { id: 5, type: 'module', title: 'Module Configuration', message: 'Pharmacy module configuration updated', time: '2 days ago', read: true },
      ]
    }

    return []
  }

  const notifications = getNotificationsForRole()

  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'all') return true
    if (filter === 'unread') return !notif.read
    if (filter === 'read') return notif.read
    return true
  })

  const unreadCount = notifications.filter(n => !n.read).length

  const getNotificationIcon = (type) => {
    const icons = {
      appointment: '📅',
      lab: '🔬',
      prescription: '💊',
      counseling: '🧠',
      task: '✅',
      instruction: '📋',
      test: '🧪',
      equipment: '🔧',
      stock: '📦',
      order: '🛒',
      session: '💬',
      booking: '📝',
      user: '👤',
      system: '⚙️',
      module: '🔌',
      audit: '🔍',
      security: '🔒',
      permission: '🔑',
      backup: '💾',
    }
    return icons[type] || '📢'
  }

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <h1>Notifications</h1>
        <div className="notification-badge-large">{unreadCount} Unread</div>
      </div>

      <div className="notifications-filters">
        <button 
          className={filter === 'all' ? 'filter-btn-active' : 'filter-btn'}
          onClick={() => setFilter('all')}
        >
          All ({notifications.length})
        </button>
        <button 
          className={filter === 'unread' ? 'filter-btn-active' : 'filter-btn'}
          onClick={() => setFilter('unread')}
        >
          Unread ({unreadCount})
        </button>
        <button 
          className={filter === 'read' ? 'filter-btn-active' : 'filter-btn'}
          onClick={() => setFilter('read')}
        >
          Read ({notifications.length - unreadCount})
        </button>
      </div>

      <div className="notifications-list">
        {filteredNotifications.length === 0 ? (
          <div className="no-notifications">
            <p>No notifications to display</p>
          </div>
        ) : (
          filteredNotifications.map(notif => (
            <div 
              key={notif.id} 
              className={`notification-item ${notif.read ? 'read' : 'unread'}`}
            >
              <div className="notification-icon">
                {getNotificationIcon(notif.type)}
              </div>
              <div className="notification-content">
                <h3>{notif.title}</h3>
                <p>{notif.message}</p>
                <span className="notification-time">{notif.time}</span>
              </div>
              {!notif.read && <div className="unread-indicator"></div>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default NotificationsPage