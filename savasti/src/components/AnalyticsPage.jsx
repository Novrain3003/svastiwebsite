import { useState } from 'react'

function AnalyticsPage({ role }) {
  const [timeRange, setTimeRange] = useState('week')

  // Sample data - in real app, this would come from backend
  const getAnalyticsData = () => {
    if (role === 'doctor') {
      return {
        appointments: {
          title: 'Appointments Overview',
          total: 156,
          thisWeek: 32,
          completed: 140,
          cancelled: 10,
          noShow: 6,
          weekData: [12, 15, 18, 22, 20, 25, 28],
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        patients: {
          title: 'Patient Statistics',
          total: 245,
          newThisMonth: 18,
          returning: 227,
          weekData: [35, 40, 38, 42, 45, 48, 50],
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        consultations: {
          title: 'Consultation Types',
          data: [
            { label: 'General', value: 45, percentage: 45 },
            { label: 'Follow-up', value: 30, percentage: 30 },
            { label: 'Emergency', value: 15, percentage: 15 },
            { label: 'Online', value: 10, percentage: 10 }
          ]
        }
      }
    }

    if (role === 'pharmacist') {
      return {
        prescriptions: {
          title: 'Prescriptions Overview',
          total: 389,
          pending: 22,
          fulfilled: 367,
          weekData: [45, 52, 48, 60, 55, 58, 71],
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        inventory: {
          title: 'Inventory Status',
          data: [
            { label: 'In Stock', value: 85, percentage: 85, color: '#2563eb' },
            { label: 'Low Stock', value: 12, percentage: 12, color: '#000000' },
            { label: 'Out of Stock', value: 3, percentage: 3, color: '#ffffff' }
          ]
        },
        topMedicines: {
          title: 'Top Dispensed Medicines',
          data: [
            { name: 'Paracetamol 500mg', count: 150 },
            { name: 'Amoxicillin 250mg', count: 89 },
            { name: 'Cetirizine 10mg', count: 76 },
            { name: 'Amlodipine 5mg', count: 65 },
            { name: 'Metformin 500mg', count: 58 }
          ]
        }
      }
    }

    if (role === 'admin' || role === 'super_admin') {
      return {
        overview: {
          title: 'System Overview',
          totalUsers: 245,
          activeToday: 156,
          appointmentsToday: 32,
          revenueThisMonth: 456000
        },
        appointments: {
          title: 'Appointments Trend',
          weekData: [28, 32, 35, 40, 38, 42, 45],
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        revenue: {
          title: 'Revenue Breakdown',
          data: [
            { label: 'Consultations', value: 234000, percentage: 51 },
            { label: 'Lab Tests', value: 112000, percentage: 25 },
            { label: 'Pharmacy', value: 89000, percentage: 20 },
            { label: 'Counseling', value: 21000, percentage: 4 }
          ]
        },
        userActivity: {
          title: 'User Activity',
          data: [
            { role: 'Patients', count: 180, percentage: 73 },
            { role: 'Doctors', count: 25, percentage: 10 },
            { role: 'Nurses', count: 15, percentage: 6 },
            { role: 'Staff', count: 25, percentage: 11 }
          ]
        }
      }
    }

    if (role === 'lab_technician') {
      return {
        tests: {
          title: 'Lab Tests Overview',
          total: 298,
          completed: 234,
          pending: 64,
          weekData: [30, 35, 38, 42, 40, 45, 48],
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        testTypes: {
          title: 'Test Types Distribution',
          data: [
            { label: 'Blood Tests', value: 45, percentage: 45 },
            { label: 'Urine Tests', value: 25, percentage: 25 },
            { label: 'Imaging', value: 20, percentage: 20 },
            { label: 'Other', value: 10, percentage: 10 }
          ]
        }
      }
    }

    if (role === 'counselor') {
      return {
        sessions: {
          title: 'Counseling Sessions',
          total: 78,
          thisWeek: 12,
          completed: 65,
          weekData: [8, 10, 12, 11, 13, 15, 14],
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        sessionTypes: {
          title: 'Session Focus Areas',
          data: [
            { label: 'Stress Management', value: 35, percentage: 35 },
            { label: 'Anxiety', value: 30, percentage: 30 },
            { label: 'Depression', value: 20, percentage: 20 },
            { label: 'Other', value: 15, percentage: 15 }
          ]
        }
      }
    }

    return null
  }

  const data = getAnalyticsData()

  if (!data) {
    return (
      <div className="analytics-page">
        <h1>Analytics</h1>
        <div className="no-analytics">
          <p>Analytics not available for this role</p>
        </div>
      </div>
    )
  }

  const renderBarChart = (chartData) => {
    const maxValue = Math.max(...chartData.weekData)
    return (
      <div className="bar-chart">
        <div className="chart-bars">
          {chartData.weekData.map((value, index) => {
            const height = (value / maxValue) * 100
            return (
              <div key={index} className="bar-wrapper">
                <div className="bar-value">{value}</div>
                <div className="bar" style={{ height: `${height}%` }}></div>
                <div className="bar-label">{chartData.labels[index]}</div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const renderProgressBars = (items) => {
    return (
      <div className="progress-bars">
        {items.map((item, index) => (
          <div key={index} className="progress-item">
            <div className="progress-header">
              <span className="progress-label">{item.label}</span>
              <span className="progress-value">{item.value || item.count}</span>
            </div>
            <div className="progress-bar-bg">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${item.percentage || (item.count / 150 * 100)}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  const renderStatsGrid = (stats) => {
    return (
      <div className="stats-grid">
        {Object.entries(stats).map(([key, value]) => (
          <div key={key} className="stat-box">
            <div className="stat-label">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
            <div className="stat-value">
              {typeof value === 'number' && value > 1000 ? `₹${value.toLocaleString()}` : value}
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <h1>Analytics & Reports</h1>
        <div className="time-range-selector">
          <button 
            className={timeRange === 'week' ? 'time-btn-active' : 'time-btn'}
            onClick={() => setTimeRange('week')}
          >
            This Week
          </button>
          <button 
            className={timeRange === 'month' ? 'time-btn-active' : 'time-btn'}
            onClick={() => setTimeRange('month')}
          >
            This Month
          </button>
          <button 
            className={timeRange === 'year' ? 'time-btn-active' : 'time-btn'}
            onClick={() => setTimeRange('year')}
          >
            This Year
          </button>
        </div>
      </div>

      <div className="analytics-content">
        {/* System Overview for Admin/Super Admin */}
        {(role === 'admin' || role === 'super_admin') && data.overview && (
          <div className="analytics-card">
            <h2>{data.overview.title}</h2>
            {renderStatsGrid(data.overview)}
          </div>
        )}

        {/* Appointments Chart */}
        {data.appointments && (
          <div className="analytics-card">
            <h2>{data.appointments.title}</h2>
            {data.appointments.total && (
              <div className="chart-summary">
                <div className="summary-item">
                  <span className="summary-label">Total</span>
                  <span className="summary-value">{data.appointments.total}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">This Week</span>
                  <span className="summary-value">{data.appointments.thisWeek}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Completed</span>
                  <span className="summary-value">{data.appointments.completed}</span>
                </div>
              </div>
            )}
            {renderBarChart(data.appointments)}
          </div>
        )}

        {/* Patients Chart for Doctor */}
        {data.patients && (
          <div className="analytics-card">
            <h2>{data.patients.title}</h2>
            <div className="chart-summary">
              <div className="summary-item">
                <span className="summary-label">Total Patients</span>
                <span className="summary-value">{data.patients.total}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">New This Month</span>
                <span className="summary-value">{data.patients.newThisMonth}</span>
              </div>
            </div>
            {renderBarChart(data.patients)}
          </div>
        )}

        {/* Consultation Types for Doctor */}
        {data.consultations && (
          <div className="analytics-card">
            <h2>{data.consultations.title}</h2>
            {renderProgressBars(data.consultations.data)}
          </div>
        )}

        {/* Prescriptions for Pharmacist */}
        {data.prescriptions && (
          <div className="analytics-card">
            <h2>{data.prescriptions.title}</h2>
            <div className="chart-summary">
              <div className="summary-item">
                <span className="summary-label">Total</span>
                <span className="summary-value">{data.prescriptions.total}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Fulfilled</span>
                <span className="summary-value">{data.prescriptions.fulfilled}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Pending</span>
                <span className="summary-value">{data.prescriptions.pending}</span>
              </div>
            </div>
            {renderBarChart(data.prescriptions)}
          </div>
        )}

        {/* Inventory for Pharmacist */}
        {data.inventory && (
          <div className="analytics-card">
            <h2>{data.inventory.title}</h2>
            {renderProgressBars(data.inventory.data)}
          </div>
        )}

        {/* Top Medicines for Pharmacist */}
        {data.topMedicines && (
          <div className="analytics-card">
            <h2>{data.topMedicines.title}</h2>
            {renderProgressBars(data.topMedicines.data)}
          </div>
        )}

        {/* Revenue for Admin */}
        {data.revenue && (
          <div className="analytics-card">
            <h2>{data.revenue.title}</h2>
            {renderProgressBars(data.revenue.data)}
          </div>
        )}

        {/* User Activity for Admin */}
        {data.userActivity && (
          <div className="analytics-card">
            <h2>{data.userActivity.title}</h2>
            {renderProgressBars(data.userActivity.data)}
          </div>
        )}

        {/* Tests for Lab Technician */}
        {data.tests && (
          <div className="analytics-card">
            <h2>{data.tests.title}</h2>
            <div className="chart-summary">
              <div className="summary-item">
                <span className="summary-label">Total</span>
                <span className="summary-value">{data.tests.total}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Completed</span>
                <span className="summary-value">{data.tests.completed}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Pending</span>
                <span className="summary-value">{data.tests.pending}</span>
              </div>
            </div>
            {renderBarChart(data.tests)}
          </div>
        )}

        {/* Test Types for Lab Technician */}
        {data.testTypes && (
          <div className="analytics-card">
            <h2>{data.testTypes.title}</h2>
            {renderProgressBars(data.testTypes.data)}
          </div>
        )}

        {/* Sessions for Counselor */}
        {data.sessions && (
          <div className="analytics-card">
            <h2>{data.sessions.title}</h2>
            <div className="chart-summary">
              <div className="summary-item">
                <span className="summary-label">Total</span>
                <span className="summary-value">{data.sessions.total}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">This Week</span>
                <span className="summary-value">{data.sessions.thisWeek}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Completed</span>
                <span className="summary-value">{data.sessions.completed}</span>
              </div>
            </div>
            {renderBarChart(data.sessions)}
          </div>
        )}

        {/* Session Types for Counselor */}
        {data.sessionTypes && (
          <div className="analytics-card">
            <h2>{data.sessionTypes.title}</h2>
            {renderProgressBars(data.sessionTypes.data)}
          </div>
        )}
      </div>
    </div>
  )
}

export default AnalyticsPage