import { useState } from 'react'

function AdminDashboard({ onLogout }) {
  const [activePage, setActivePage] = useState('dashboard')

  return (
    <div className="dashboard-container">
      <nav className="sidebar">
        <h2>Svasti Telemedice</h2>
        <p className="user-info">Admin: Kiran Adhikari</p>
        <p className="user-role">System Administrator</p>
        <ul className="nav-menu">
          <li onClick={() => setActivePage('dashboard')} className={activePage === 'dashboard' ? 'active' : ''}>
            Dashboard
          </li>
          <li onClick={() => setActivePage('users')} className={activePage === 'users' ? 'active' : ''}>
            User Management
          </li>
          <li onClick={() => setActivePage('reports')} className={activePage === 'reports' ? 'active' : ''}>
            Reports
          </li>
          <li onClick={() => setActivePage('modules')} className={activePage === 'modules' ? 'active' : ''}>
            Module Status
          </li>
          <li onClick={() => setActivePage('logs')} className={activePage === 'logs' ? 'active' : ''}>
            Audit Logs
          </li>
          <li onClick={() => setActivePage('settings')} className={activePage === 'settings' ? 'active' : ''}>
            Settings
          </li>
          <li onClick={() => setActivePage('analytics')} className={activePage === 'analytics' ? 'active' : ''}>
  Analytics
</li>
        </ul>
        <button onClick={onLogout} className="logout-btn">Logout</button>
      </nav>

      <main className="main-content">
        {activePage === 'dashboard' && (
          <div>
            <h1>Welcome, Admin Kiran Adhikari</h1>
            
            <div className="dashboard-grid">
              <div className="card">
                <h3>Total Users</h3>
                <p className="stat-number">245</p>
              </div>
              <div className="card">
                <h3>Active Patients</h3>
                <p className="stat-number">180</p>
              </div>
              <div className="card">
                <h3>Healthcare Staff</h3>
                <p className="stat-number">45</p>
              </div>
              <div className="card">
                <h3>Appointments Today</h3>
                <p className="stat-number">32</p>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="card">
                <h3>System Overview</h3>
                <div className="stat-item">
                  <p><strong>Total Appointments This Month:</strong> 456</p>
                </div>
                <div className="stat-item">
                  <p><strong>Lab Tests Completed:</strong> 234</p>
                </div>
                <div className="stat-item">
                  <p><strong>Prescriptions Issued:</strong> 389</p>
                </div>
                <div className="stat-item">
                  <p><strong>Counseling Sessions:</strong> 78</p>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('reports')}>
                  View Detailed Reports
                </button>
              </div>

              <div className="card">
                <h3>Quick Actions</h3>
                <button className="action-btn" onClick={() => setActivePage('users')}>
                  Add New User
                </button>
                <button className="action-btn" onClick={() => setActivePage('reports')}>
                  Generate Report
                </button>
                <button className="action-btn" onClick={() => setActivePage('logs')}>
                  View Audit Logs
                </button>
              </div>

              <div className="card">
                <h3>Recent Activities</h3>
                <div className="activity-item">
                  <p><strong>New Doctor Added:</strong> Dr. Sita Sharma</p>
                  <p>Time: 16 Dec 2025, 9:30 AM</p>
                </div>
                <div className="activity-item">
                  <p><strong>Patient Registered:</strong> Ramesh Thapa</p>
                  <p>Time: 16 Dec 2025, 9:00 AM</p>
                </div>
                <div className="activity-item">
                  <p><strong>Module Enabled:</strong> Counseling Services</p>
                  <p>Time: 15 Dec 2025, 5:00 PM</p>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('logs')}>
                  View All Activities
                </button>
              </div>

              <div className="card">
                <h3>Module Status</h3>
                <div className="module-item">
                  <p><strong>Appointments:</strong> <span className="status-active">Active</span></p>
                </div>
                <div className="module-item">
                  <p><strong>EMR:</strong> <span className="status-active">Active</span></p>
                </div>
                <div className="module-item">
                  <p><strong>Laboratory:</strong> <span className="status-active">Active</span></p>
                </div>
                <div className="module-item">
                  <p><strong>Pharmacy:</strong> <span className="status-active">Active</span></p>
                </div>
                <div className="module-item">
                  <p><strong>Counseling:</strong> <span className="status-active">Active</span></p>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('modules')}>
                  Manage Modules
                </button>
              </div>
            </div>
          </div>
        )}

        {activePage === 'users' && (
          <div className="page-container">
            <h1>User Management</h1>
            
            <div className="page-actions">
              <button className="btn-primary">Add New User</button>
              <input type="text" placeholder="Search users..." className="search-input" />
            </div>

            <div className="users-list">
              <div className="user-card card">
                <h3>Dr. Suman Poudel</h3>
                <p><strong>Role:</strong> Doctor</p>
                <p><strong>Specialty:</strong> General Physician</p>
                <p><strong>Email:</strong> suman.poudel@svasti.com</p>
                <p><strong>Phone:</strong> +977-9841234567</p>
                <p><strong>Status:</strong> <span className="status-active">Active</span></p>
                <p><strong>Joined:</strong> 15 Jan 2024</p>
                <div className="user-actions">
                  <button className="btn-secondary">Edit</button>
                  <button className="btn-secondary">View Details</button>
                  <button className="btn-danger">Deactivate</button>
                </div>
              </div>

              <div className="user-card card">
                <h3>Dr. Ramesh Khadka</h3>
                <p><strong>Role:</strong> Doctor</p>
                <p><strong>Specialty:</strong> Cardiologist</p>
                <p><strong>Email:</strong> ramesh.khadka@svasti.com</p>
                <p><strong>Phone:</strong> +977-9841234568</p>
                <p><strong>Status:</strong> <span className="status-active">Active</span></p>
                <p><strong>Joined:</strong> 20 Feb 2024</p>
                <div className="user-actions">
                  <button className="btn-secondary">Edit</button>
                  <button className="btn-secondary">View Details</button>
                  <button className="btn-danger">Deactivate</button>
                </div>
              </div>

              <div className="user-card card">
                <h3>Elina Panthi</h3>
                <p><strong>Role:</strong> Nurse</p>
                <p><strong>Department:</strong> General Ward</p>
                <p><strong>Email:</strong> elina.panthi@svasti.com</p>
                <p><strong>Phone:</strong> +977-9841234569</p>
                <p><strong>Status:</strong> <span className="status-active">Active</span></p>
                <p><strong>Joined:</strong> 10 Mar 2024</p>
                <div className="user-actions">
                  <button className="btn-secondary">Edit</button>
                  <button className="btn-secondary">View Details</button>
                  <button className="btn-danger">Deactivate</button>
                </div>
              </div>

              <div className="user-card card">
                <h3>Dipesh Pokhrel</h3>
                <p><strong>Role:</strong> Lab Technician</p>
                <p><strong>Department:</strong> Laboratory</p>
                <p><strong>Email:</strong> dipesh.pokhrel@svasti.com</p>
                <p><strong>Phone:</strong> +977-9841234570</p>
                <p><strong>Status:</strong> <span className="status-active">Active</span></p>
                <p><strong>Joined:</strong> 05 Apr 2024</p>
                <div className="user-actions">
                  <button className="btn-secondary">Edit</button>
                  <button className="btn-secondary">View Details</button>
                  <button className="btn-danger">Deactivate</button>
                </div>
              </div>

              <div className="user-card card">
                <h3>Laxmi Shrestha</h3>
                <p><strong>Role:</strong> Pharmacist</p>
                <p><strong>Department:</strong> Pharmacy</p>
                <p><strong>Email:</strong> laxmi.shrestha@svasti.com</p>
                <p><strong>Phone:</strong> +977-9841234571</p>
                <p><strong>Status:</strong> <span className="status-active">Active</span></p>
                <p><strong>Joined:</strong> 12 May 2024</p>
                <div className="user-actions">
                  <button className="btn-secondary">Edit</button>
                  <button className="btn-secondary">View Details</button>
                  <button className="btn-danger">Deactivate</button>
                </div>
              </div>

              <div className="user-card card">
                <h3>Sita Tamang</h3>
                <p><strong>Role:</strong> Counselor</p>
                <p><strong>Specialty:</strong> Stress & Anxiety</p>
                <p><strong>Email:</strong> sita.tamang@svasti.com</p>
                <p><strong>Phone:</strong> +977-9841234572</p>
                <p><strong>Status:</strong> <span className="status-active">Active</span></p>
                <p><strong>Joined:</strong> 18 Jun 2024</p>
                <div className="user-actions">
                  <button className="btn-secondary">Edit</button>
                  <button className="btn-secondary">View Details</button>
                  <button className="btn-danger">Deactivate</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default AdminDashboard
