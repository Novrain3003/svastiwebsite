import { useState } from 'react'

function SuperAdminDashboard({ onLogout }) {
  const [activePage, setActivePage] = useState('dashboard')

  return (
    <div className="dashboard-container">
      <nav className="sidebar">
        <h2>Svasti</h2>
        <p className="user-info">Super Admin: Alex Thompson</p>
        <p className="user-role">System Super Administrator</p>
        <ul className="nav-menu">
          <li onClick={() => setActivePage('dashboard')} className={activePage === 'dashboard' ? 'active' : ''}>
            Dashboard
          </li>
          <li onClick={() => setActivePage('roles')} className={activePage === 'roles' ? 'active' : ''}>
            Role Management
          </li>
          <li onClick={() => setActivePage('permissions')} className={activePage === 'permissions' ? 'active' : ''}>
            Permissions
          </li>
          <li onClick={() => setActivePage('modules')} className={activePage === 'modules' ? 'active' : ''}>
            Module Configuration
          </li>
          <li onClick={() => setActivePage('users')} className={activePage === 'users' ? 'active' : ''}>
            All Users
          </li>
          <li onClick={() => setActivePage('system')} className={activePage === 'system' ? 'active' : ''}>
            System Health
          </li>
          <li onClick={() => setActivePage('logs')} className={activePage === 'logs' ? 'active' : ''}>
            Global Audit Logs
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
            <h1>Welcome, Super Admin Alex Thompson</h1>
            
            <div className="dashboard-grid">
              <div className="card">
                <h3>Total System Users</h3>
                <p className="stat-number">245</p>
              </div>
              <div className="card">
                <h3>Active Roles</h3>
                <p className="stat-number">8</p>
              </div>
              <div className="card">
                <h3>Active Modules</h3>
                <p className="stat-number">5</p>
              </div>
              <div className="card">
                <h3>System Uptime</h3>
                <p className="stat-number">99.8%</p>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="card">
                <h3>Platform Overview</h3>
                <div className="stat-item">
                  <p><strong>Total Patients:</strong> 180</p>
                </div>
                <div className="stat-item">
                  <p><strong>Total Doctors:</strong> 25</p>
                </div>
                <div className="stat-item">
                  <p><strong>Total Nurses:</strong> 15</p>
                </div>
                <div className="stat-item">
                  <p><strong>Total Lab Technicians:</strong> 10</p>
                </div>
                <div className="stat-item">
                  <p><strong>Total Pharmacists:</strong> 8</p>
                </div>
                <div className="stat-item">
                  <p><strong>Total Counselors:</strong> 5</p>
                </div>
                <div className="stat-item">
                  <p><strong>Total Admins:</strong> 2</p>
                </div>
              </div>

              <div className="card">
                <h3>Quick Actions</h3>
                <button className="action-btn" onClick={() => setActivePage('roles')}>
                  Manage Roles
                </button>
                <button className="action-btn" onClick={() => setActivePage('permissions')}>
                  Configure Permissions
                </button>
                <button className="action-btn" onClick={() => setActivePage('modules')}>
                  Manage Modules
                </button>
                <button className="action-btn" onClick={() => setActivePage('system')}>
                  System Settings
                </button>
              </div>

              <div className="card">
                <h3>System Health Monitoring</h3>
                <div className="health-item">
                  <p><strong>Database:</strong> <span className="status-healthy">Healthy</span></p>
                </div>
                <div className="health-item">
                  <p><strong>API Server:</strong> <span className="status-healthy">Healthy</span></p>
                </div>
                <div className="health-item">
                  <p><strong>Storage:</strong> <span className="status-healthy">Healthy</span></p>
                </div>
                <div className="health-item">
                  <p><strong>Email Service:</strong> <span className="status-healthy">Healthy</span></p>
                </div>
                <div className="health-item">
                  <p><strong>SMS Service:</strong> <span className="status-healthy">Healthy</span></p>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('system')}>
                  View Details
                </button>
              </div>

              <div className="card">
                <h3>Recent Critical Activities</h3>
                <div className="activity-item">
                  <p><strong>Role Modified:</strong> Doctor permissions updated</p>
                  <p>By: Super Admin | Time: 16 Dec 2025, 10:00 AM</p>
                </div>
                <div className="activity-item">
                  <p><strong>Module Enabled:</strong> Counseling Services</p>
                  <p>By: Admin Michael Stevens | Time: 15 Dec 2025, 5:00 PM</p>
                </div>
                <div className="activity-item">
                  <p><strong>New Admin Created:</strong> Sarah Wilson</p>
                  <p>By: Super Admin | Time: 15 Dec 2025, 2:00 PM</p>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('logs')}>
                  View All Logs
                </button>
              </div>
            </div>
          </div>
        )}

        {activePage === 'roles' && (
          <div className="page-container">
            <h1>Role Management</h1>
            
            <div className="page-actions">
              <button className="btn-primary">Create New Role</button>
            </div>

            <div className="roles-list">
              <div className="role-card card">
                <h3>Super Admin</h3>
                <p><strong>Description:</strong> Full system control and configuration</p>
                <p><strong>Total Users:</strong> 1</p>
                <p><strong>Permissions:</strong> All (Complete Access)</p>
                <div className="role-actions">
                  <button className="btn-secondary">View Permissions</button>
                </div>
              </div>

              <div className="role-card card">
                <h3>Admin</h3>
                <p><strong>Description:</strong> Organization-level management and reporting</p>
                <p><strong>Total Users:</strong> 2</p>
                <p><strong>Permissions:</strong> User Management, Reports, Audit Logs, Module Status</p>
                <div className="role-actions">
                  <button className="btn-secondary">Edit Role</button>
                  <button className="btn-secondary">View Permissions</button>
                </div>
              </div>

              <div className="role-card card">
                <h3>Doctor</h3>
                <p><strong>Description:</strong> Patient consultations and medical management</p>
                <p><strong>Total Users:</strong> 25</p>
                <p><strong>Permissions:</strong> Appointments, EMR, Prescriptions, Lab Reports (View)</p>
                <div className="role-actions">
                  <button className="btn-secondary">Edit Role</button>
                  <button className="btn-secondary">View Permissions</button>
                  <button className="btn-danger">Delete Role</button>
                </div>
              </div>

              <div className="role-card card">
                <h3>Nurse</h3>
                <p><strong>Description:</strong> Patient vitals entry and assistance</p>
                <p><strong>Total Users:</strong> 15</p>
                <p><strong>Permissions:</strong> Appointments (View), EMR (Vitals Entry)</p>
                <div className="role-actions">
                  <button className="btn-secondary">Edit Role</button>
                  <button className="btn-secondary">View Permissions</button>
                  <button className="btn-danger">Delete Role</button>
                </div>
              </div>

              <div className="role-card card">
                <h3>Lab Technician</h3>
                <p><strong>Description:</strong> Lab test processing and report management</p>
                <p><strong>Total Users:</strong> 10</p>
                <p><strong>Permissions:</strong> Lab Management (Full Access)</p>
                <div className="role-actions">
                  <button className="btn-secondary">Edit Role</button>
                  <button className="btn-secondary">View Permissions</button>
                  <button className="btn-danger">Delete Role</button>
                </div>
              </div>

              <div className="role-card card">
                <h3>Pharmacist</h3>
                <p><strong>Description:</strong> Prescription fulfillment and inventory</p>
                <p><strong>Total Users:</strong> 8</p>
                <p><strong>Permissions:</strong> Pharmacy Management (Full Access)</p>
                <div className="role-actions">
                  <button className="btn-secondary">Edit Role</button>
                  <button className="btn-secondary">View Permissions</button>
                  <button className="btn-danger">Delete Role</button>
                </div>
              </div>

              <div className="role-card card">
                <h3>Counselor</h3>
                <p><strong>Description:</strong> Mental health counseling sessions</p>
                <p><strong>Total Users:</strong> 5</p>
                <p><strong>Permissions:</strong> Counseling Services (Full Access)</p>
                <div className="role-actions">
                  <button className="btn-secondary">Edit Role</button>
                  <button className="btn-secondary">View Permissions</button>
                  <button className="btn-danger">Delete Role</button>
                </div>
              </div>

              <div className="role-card card">
                <h3>Patient</h3>
                <p><strong>Description:</strong> Healthcare service consumer</p>
                <p><strong>Total Users:</strong> 180</p>
                <p><strong>Permissions:</strong> Appointments, Own EMR, Lab Reports, Prescriptions, Counseling</p>
                <div className="role-actions">
                  <button className="btn-secondary">Edit Role</button>
                  <button className="btn-secondary">View Permissions</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === 'permissions' && (
          <div className="page-container">
            <h1>Permission Management</h1>
            
            <div className="permission-matrix card">
              <h2>Role-Permission Matrix</h2>
              <p>Configure permissions for each role</p>
              
              <div className="matrix-table">
                <table>
                  <thead>
                    <tr>
                      <th>Module/Feature</th>
                      <th>Super Admin</th>
                      <th>Admin</th>
                      <th>Doctor</th>
                      <th>Nurse</th>
                      <th>Lab Tech</th>
                      <th>Pharmacist</th>
                      <th>Counselor</th>
                      <th>Patient</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Appointments - View</strong></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                    </tr>
                    <tr>
                      <td><strong>Appointments - Create</strong></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                    </tr>
                    <tr>
                      <td><strong>EMR - View</strong></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                    </tr>
                    <tr>
                      <td><strong>EMR - Edit</strong></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                    </tr>
                    <tr>
                      <td><strong>Lab - View</strong></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                    </tr>
                    <tr>
                      <td><strong>Lab - Process</strong></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                    </tr>
                    <tr>
                      <td><strong>Pharmacy - View</strong></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                    </tr>
                    <tr>
                      <td><strong>Pharmacy - Fulfill</strong></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                    </tr>
                    <tr>
                      <td><strong>Counseling - View</strong></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                    </tr>
                    <tr>
                      <td><strong>User Management</strong></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                    </tr>
                    <tr>
                      <td><strong>Reports</strong></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                    </tr>
                    <tr>
                      <td><strong>System Configuration</strong></td>
                      <td><input type="checkbox" checked readOnly /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                      <td><input type="checkbox" /></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <button className="btn-primary">Save Permission Changes</button>
            </div>
          </div>
        )}

        {activePage === 'modules' && (
          <div className="page-container">
            <h1>Module Configuration</h1>
            
            <div className="modules-config-list">
              <div className="module-config-card card">
                <h3>Appointment Management</h3>
                <p><strong>Status:</strong> <span className="status-active">Enabled</span></p>
                <p><strong>Version:</strong> 1.2.0</p>
                <p><strong>Last Updated:</strong> 01 Dec 2025</p>
                <div className="config-options">
                  <h4>Configuration Options:</h4>
                  <div className="config-item">
                    <label>Allow Online Booking:</label>
                    <select>
                      <option>Enabled</option>
                      <option>Disabled</option>
                    </select>
                  </div>
                  <div className="config-item">
                    <label>Default Duration:</label>
                    <select>
                      <option>30 minutes</option>
                      <option>45 minutes</option>
                      <option>60 minutes</option>
                    </select>
                  </div>
                  <div className="config-item">
                    <label>Max Appointments per Day:</label>
                    <input type="number" value="50" />
                  </div>
                </div>
                <div className="module-actions">
                  <button className="btn-primary">Save Configuration</button>
                  <button className="btn-danger">Disable Module</button>
                </div>
              </div>

              <div className="module-config-card card">
                <h3>EMR (Electronic Medical Records)</h3>
                <p><strong>Status:</strong> <span className="status-active">Enabled</span></p>
                <p><strong>Version:</strong> 1.5.0</p>
                <p><strong>Last Updated:</strong> 05 Dec 2025</p>
                <div className="config-options">
                  <h4>Configuration Options:</h4>
                  <div className="config-item">
                    <label>Document Upload Limit (MB):</label>
                    <input type="number" value="10" />
                  </div>
                  <div className="config-item">
                    <label>Allow Patient Self-Entry:</label>
                    <select>
                      <option>Disabled</option>
                      <option>Enabled</option>
                    </select>
                  </div>
                  <div className="config-item">
                    <label>Audit Trail:</label>
                    <select>
                      <option>Enabled</option>
                      <option>Disabled</option>
                    </select>
                  </div>
                </div>
                <div className="module-actions">
                  <button className="btn-primary">Save Configuration</button>
                  <button className="btn-danger">Disable Module</button>
                </div>
              </div>

              <div className="module-config-card card">
                <h3>Laboratory Management</h3>
                <p><strong>Status:</strong> <span className="status-active">Enabled</span></p>
                <p><strong>Version:</strong> 1.3.0</p>
                <p><strong>Last Updated:</strong> 10 Dec 2025</p>
                <div className="config-options">
                  <h4>Configuration Options:</h4>
                  <div className="config-item">
                    <label>Auto-Generate Reports:</label>
                    <select>
                      <option>Enabled</option>
                      <option>Disabled</option>
                    </select>
                  </div>
                  <div className="config-item">
                    <label>Sample Tracking:</label>
                    <select>
                      <option>Enabled</option>
                      <option>Disabled</option>
                    </select>
                  </div>
                  <div className="config-item">
                    <label>Default TAT (hours):</label>
                    <input type="number" value="24" />
                  </div>
                </div>
                <div className="module-actions">
                  <button className="btn-primary">Save Configuration</button>
                  <button className="btn-danger">Disable Module</button>
                </div>
              </div>

              <div className="module-config-card card">
                <h3>Pharmacy Management</h3>
                <p><strong>Status:</strong> <span className="status-active">Enabled</span></p>
                <p><strong>Version:</strong> 1.4.0</p>
                <p><strong>Last Updated:</strong> 08 Dec 2025</p>
                <div className="config-options">
                  <h4>Configuration Options:</h4>
                  <div className="config-item">
                    <label>Inventory Management:</label>
                    <select>
                      <option>Enabled</option>
                      <option>Disabled</option>
                    </select>
                  </div>
                  <div className="config-item">
                    <label>Low Stock Alert Threshold:</label>
                    <input type="number" value="100" />
                  </div>
                  <div className="config-item">
                    <label>Home Delivery:</label>
                    <select>
                      <option>Enabled</option>
                      <option>Disabled</option>
                    </select>
                  </div>
                </div>
                <div className="module-actions">
                  <button className="btn-primary">Save Configuration</button>
                  <button className="btn-danger">Disable Module</button>
                </div>
              </div>

              <div className="module-config-card card">
                <h3>Counseling Services</h3>
                <p><strong>Status:</strong> <span className="status-active">Enabled</span></p>
                <p><strong>Version:</strong> 1.1.0</p>
                <p><strong>Last Updated:</strong> 15 Dec 2025</p>
                <div className="config-options">
                  <h4>Configuration Options:</h4>
                  <div className="config-item">
                    <label>Video Call Integration:</label>
                    <select>
                      <option>Enabled</option>
                      <option>Disabled</option>
                    </select>
                  </div>
                  <div className="config-item">
                    <label>Default Session Duration:</label>
                    <select>
                      <option>45 minutes</option>
                      <option>60 minutes</option>
                      <option>90 minutes</option>
                    </select>
                  </div>
                  <div className="config-item">
                    <label>Allow Group Sessions:</label>
                    <select>
                      <option>Enabled</option>
                      <option>Disabled</option>
                    </select>
                  </div>
                </div>
                <div className="module-actions">
                  <button className="btn-primary">Save Configuration</button>
                  <button className="btn-danger">Disable Module</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === 'users' && (
          <div className="page-container">
            <h1>All System Users</h1>
            
            <div className="page-actions">
              <input type="text" placeholder="Search users..." className="search-input" />
              <select>
                <option>All Roles</option>
                <option>Super Admin</option>
                <option>Admin</option>
                <option>Doctor</option>
                <option>Nurse</option>
                <option>Lab Technician</option>
                <option>Pharmacist</option>
                <option>Counselor</option>
                <option>Patient</option>
              </select>
              <button className="btn-secondary">Filter</button>
            </div>

            <div className="users-list">
              <div className="user-card card">
                <h3>Alex Thompson</h3>
                <p><strong>Role:</strong> Super Admin</p>
                <p><strong>Email:</strong> alex.thompson@svasti.com</p>
                <p><strong>Status:</strong> <span className="status-active">Active</span></p>
                <p><strong>Last Login:</strong> 16 Dec 2025, 9:00 AM</p>
                <div className="user-actions">
                  <button className="btn-secondary">View Details</button>
                </div>
              </div>

              <div className="user-card card">
                <h3>Michael Stevens</h3>
                <p><strong>Role:</strong> Admin</p>
                <p><strong>Email:</strong> michael.stevens@svasti.com</p>
                <p><strong>Status:</strong> <span className="status-active">Active</span></p>
                <p><strong>Last Login:</strong> 16 Dec 2025, 8:30 AM</p>
                <div className="user-actions">
                  <button className="btn-secondary">Edit</button>
                  <button className="btn-secondary">View Details</button>
                  <button className="btn-danger">Deactivate</button>
                </div>
              </div>

              <div className="user-card card">
                <h3>Dr. Sarah Smith</h3>
                <p><strong>Role:</strong> Doctor</p>
                <p><strong>Email:</strong> sarah.smith@svasti.com</p>
                <p><strong>Status:</strong> <span className="status-active">Active</span></p>
                <p><strong>Last Login:</strong> 16 Dec 2025, 10:15 AM</p>
                <div className="user-actions">
                  <button className="btn-secondary">Edit</button>
                  <button className="btn-secondary">View Details</button>
                  <button className="btn-danger">Deactivate</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === 'system' && (
          <div className="page-container">
            <h1>System Health & Configuration</h1>
            
            <div className="system-health">
              <h2>System Health Monitoring</h2>
              <div className="health-grid">
                <div className="health-card card">
                  <h3>Database Server</h3>
                  <p><strong>Status:</strong> <span className="status-healthy">Healthy</span></p>
                  <p><strong>Uptime:</strong> 99.9%</p>
                  <p><strong>Response Time:</strong> 45ms</p>
                  <p><strong>Connections:</strong> 23/100</p>
                </div>

                <div className="health-card card">
                  <h3>API Server</h3>
                  <p><strong>Status:</strong> <span className="status-healthy">Healthy</span></p>
                  <p><strong>Uptime:</strong> 99.8%</p>
                  <p><strong>Response Time:</strong> 120ms</p>
                  <p><strong>Active Requests:</strong> 15</p>
                </div>

                <div className="health-card card">
                  <h3>Storage</h3>
                  <p><strong>Status:</strong> <span className="status-healthy">Healthy</span></p>
                  <p><strong>Total Space:</strong> 500 GB</p>
                  <p><strong>Used Space:</strong> 180 GB (36%)</p>
                  <p><strong>Available:</strong> 320 GB</p>
                </div>

                <div className="health-card card">
                  <h3>Email Service</h3>
                  <p><strong>Status:</strong> <span className="status-healthy">Healthy</span></p>
                  <p><strong>Sent Today:</strong> 145</p>
                  <p><strong>Failed:</strong> 2</p>
                  <p><strong>Success Rate:</strong> 98.6%</p>
                </div>

                <div className="health-card card">
                  <h3>SMS Service</h3>
                  <p><strong>Status:</strong> <span className="status-healthy">Healthy</span></p>
                  <p><strong>Sent Today:</strong> 89</p>
                  <p><strong>Failed:</strong> 1</p>
                  <p><strong>Success Rate:</strong> 98.9
                  %</p>
</div>
</div>
</div>
<div className="system-config card">
          <h2>Global System Configuration</h2>
          <form>
            <div className="form-group">
              <label>System Name</label>
              <input type="text" value="Svasti - Integrated Telemedicine" />
            </div>

            <div className="form-group">
              <label>System Timezone</label>
              <select>
                <option>Asia/Kathmandu (UTC+5:45)</option>
                <option>Asia/Kolkata (UTC+5:30)</option>
                <option>UTC</option>
              </select>
            </div>

            <div className="form-group">
              <label>Session Timeout (minutes)</label>
              <input type="number" value="30" />
            </div>

            <div className="form-group">
              <label>Max Login Attempts</label>
              <input type="number" value="5" />
            </div>

            <div className="form-group">
              <label>Password Expiry (days)</label>
              <input type="number" value="90" />
            </div>

            <div className="form-group">
              <label>Backup Frequency</label>
              <select>
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
            </div>

            <button type="submit" className="btn-primary">Save Configuration</button>
          </form>
        </div>
      </div>
    )}

    {activePage === 'logs' && (
      <div className="page-container">
        <h1>Global Audit Logs</h1>
        
        <div className="logs-filters">
          <select>
            <option>All Actions</option>
            <option>User Login</option>
            <option>User Created</option>
            <option>User Modified</option>
            <option>Role Changed</option>
            <option>Permission Changed</option>
            <option>Module Changed</option>
            <option>System Config</option>
          </select>
          <select>
            <option>All Roles</option>
            <option>Super Admin</option>
            <option>Admin</option>
            <option>Doctor</option>
            <option>Other</option>
          </select>
          <input type="date" />
          <button className="btn-secondary">Filter</button>
        </div>

        <div className="logs-list">
          <div className="log-card card">
            <p><strong>Action:</strong> Permission Modified</p>
            <p><strong>User:</strong> Super Admin Alex Thompson</p>
            <p><strong>Details:</strong> Updated Doctor role permissions - Added Lab Report View</p>
            <p><strong>Timestamp:</strong> 16 Dec 2025, 10:00 AM</p>
            <p><strong>IP Address:</strong> 192.168.1.10</p>
            <p><strong>Status:</strong> Success</p>
          </div>

          <div className="log-card card">
            <p><strong>Action:</strong> Module Enabled</p>
            <p><strong>User:</strong> Admin Michael Stevens</p>
            <p><strong>Details:</strong> Enabled Counseling Services Module</p>
            <p><strong>Timestamp:</strong> 15 Dec 2025, 5:00 PM</p>
            <p><strong>IP Address:</strong> 192.168.1.25</p>
            <p><strong>Status:</strong> Success</p>
          </div>

          <div className="log-card card">
            <p><strong>Action:</strong> User Created</p>
            <p><strong>User:</strong> Super Admin Alex Thompson</p>
            <p><strong>Details:</strong> Created new Admin - Sarah Wilson</p>
            <p><strong>Timestamp:</strong> 15 Dec 2025, 2:00 PM</p>
            <p><strong>IP Address:</strong> 192.168.1.10</p>
            <p><strong>Status:</strong> Success</p>
          </div>

          <div className="log-card card">
            <p><strong>Action:</strong> System Configuration Changed</p>
            <p><strong>User:</strong> Super Admin Alex Thompson</p>
            <p><strong>Details:</strong> Updated Session Timeout from 20 to 30 minutes</p>
            <p><strong>Timestamp:</strong> 14 Dec 2025, 11:00 AM</p>
            <p><strong>IP Address:</strong> 192.168.1.10</p>
            <p><strong>Status:</strong> Success</p>
          </div>

          <div className="log-card card">
            <p><strong>Action:</strong> Failed Login Attempt</p>
            <p><strong>Username:</strong> unknown_admin</p>
            <p><strong>Details:</strong> Multiple failed login attempts detected</p>
            <p><strong>Timestamp:</strong> 13 Dec 2025, 3:45 PM</p>
            <p><strong>IP Address:</strong> 203.45.67.89</p>
            <p><strong>Status:</strong> Failed - Account Locked</p>
          </div>

          <div className="log-card card">
            <p><strong>Action:</strong> Role Created</p>
            <p><strong>User:</strong> Super Admin Alex Thompson</p>
            <p><strong>Details:</strong> Created new role - Billing Manager</p>
            <p><strong>Timestamp:</strong> 12 Dec 2025, 10:30 AM</p>
            <p><strong>IP Address:</strong> 192.168.1.10</p>
            <p><strong>Status:</strong> Success</p>
          </div>
        </div>
      </div>
    )}
  </main>
</div>
  )
}
export default SuperAdminDashboard