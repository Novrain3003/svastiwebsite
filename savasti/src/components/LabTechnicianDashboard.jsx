import { useState } from 'react'

function LabTechnicianDashboard({ onLogout }) {
  const [activePage, setActivePage] = useState('dashboard')
  const [selectedTest, setSelectedTest] = useState(null)

  return (
    <div className="dashboard-container">
      <nav className="sidebar">
        <h2>Svasti</h2>
        <p className="user-info">Lab Technician: David Miller</p>
        <ul className="nav-menu">
          <li onClick={() => setActivePage('dashboard')} className={activePage === 'dashboard' ? 'active' : ''}>
            Dashboard
          </li>
          <li onClick={() => setActivePage('pending')} className={activePage === 'pending' ? 'active' : ''}>
            Pending Tests
          </li>
          <li onClick={() => setActivePage('processing')} className={activePage === 'processing' ? 'active' : ''}>
            Processing
          </li>
          <li onClick={() => setActivePage('completed')} className={activePage === 'completed' ? 'active' : ''}>
            Completed Tests
          </li>
          <li onClick={() => setActivePage('samples')} className={activePage === 'samples' ? 'active' : ''}>
            Sample Tracking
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
            <h1>Welcome, Lab Technician David Miller</h1>
            
            <div className="dashboard-grid">
              <div className="card">
                <h3>Pending Tests</h3>
                <p className="stat-number">15</p>
              </div>
              <div className="card">
                <h3>In Processing</h3>
                <p className="stat-number">8</p>
              </div>
              <div className="card">
                <h3>Completed Today</h3>
                <p className="stat-number">23</p>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="card">
                <h3>Pending Tests Queue</h3>
                <div className="test-queue-item">
                  <p><strong>Complete Blood Count (CBC)</strong></p>
                  <p>Patient: John Doe</p>
                  <p>Ordered: 16 Dec 2025, 8:00 AM</p>
                  <button className="btn-primary" onClick={() => { setSelectedTest('CBC'); setActivePage('processing'); }}>
                    Start Processing
                  </button>
                </div>
                <div className="test-queue-item">
                  <p><strong>Lipid Profile</strong></p>
                  <p>Patient: Mary Johnson</p>
                  <p>Ordered: 16 Dec 2025, 7:30 AM</p>
                  <button className="btn-primary" onClick={() => { setSelectedTest('Lipid Profile'); setActivePage('processing'); }}>
                    Start Processing
                  </button>
                </div>
                <div className="test-queue-item">
                  <p><strong>Blood Sugar - Fasting</strong></p>
                  <p>Patient: Robert Brown</p>
                  <p>Ordered: 16 Dec 2025, 7:00 AM</p>
                  <button className="btn-primary" onClick={() => { setSelectedTest('Blood Sugar'); setActivePage('processing'); }}>
                    Start Processing
                  </button>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('pending')}>
                  View All Pending Tests
                </button>
              </div>

              <div className="card">
                <h3>Quick Actions</h3>
                <button className="action-btn" onClick={() => setActivePage('pending')}>
                  Process Test
                </button>
                <button className="action-btn" onClick={() => setActivePage('processing')}>
                  Upload Report
                </button>
                <button className="action-btn" onClick={() => setActivePage('samples')}>
                  Track Sample
                </button>
              </div>

              <div className="card">
                <h3>Equipment Status</h3>
                <div className="equipment-item">
                  <p><strong>Hematology Analyzer</strong></p>
                  <p>Status: <span className="status-available">Available</span></p>
                </div>
                <div className="equipment-item">
                  <p><strong>Chemistry Analyzer</strong></p>
                  <p>Status: <span className="status-available">Available</span></p>
                </div>
                <div className="equipment-item">
                  <p><strong>Microscope Station 1</strong></p>
                  <p>Status: <span className="status-in-use">In Use</span></p>
                </div>
                <div className="equipment-item">
                  <p><strong>X-Ray Machine</strong></p>
                  <p>Status: <span className="status-maintenance">Maintenance</span></p>
                </div>
              </div>

              <div className="card">
                <h3>Recently Completed</h3>
                <div className="completed-item">
                  <p><strong>Urine Analysis</strong></p>
                  <p>Patient: Hemanta Thapa</p>
                  <p>Completed: 16 Dec 2025, 10:30 AM</p>
                </div>
                <div className="completed-item">
                  <p><strong>Thyroid Profile</strong></p>
                  <p>Patient: Anju Kunwar</p>
                  <p>Completed: 16 Dec 2025, 10:00 AM</p>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('completed')}>
                  View All Completed
                </button>
              </div>
            </div>
          </div>
        )}

        {activePage === 'pending' && (
          <div className="page-container">
            <h1>Pending Tests</h1>
            
            <div className="tests-list">
              <div className="test-card card">
                <div className="test-header">
                  <h3>Complete Blood Count (CBC)</h3>
                  <span className="status-badge pending">Sample Collected</span>
                </div>
                <p><strong>Patient:</strong> Bikash Karki</p>
                <p><strong>Patient ID:</strong> PAT-001</p>
                <p><strong>Ordered by:</strong> Dr. Sara Rai</p>
                <p><strong>Order Date:</strong> 16 Dec 2025, 8:00 AM</p>
                <p><strong>Sample ID:</strong> SMPL-12345</p>
                <p><strong>Sample Type:</strong> Blood</p>
                <p><strong>Priority:</strong> Normal</p>
                <button className="btn-primary" onClick={() => { setSelectedTest('CBC - John Doe'); setActivePage('processing'); }}>
                  Start Processing
                </button>
              </div>

              <div className="test-card card">
                <div className="test-header">
                  <h3>Lipid Profile</h3>
                  <span className="status-badge pending">Sample Collected</span>
                </div>
                <p><strong>Patient:</strong> Pabitra Bhattrai</p>
                <p><strong>Patient ID:</strong> PAT-002</p>
                <p><strong>Ordered by:</strong> Dr. Manoj Rana</p>
                <p><strong>Order Date:</strong> 16 Dec 2025, 7:30 AM</p>
                <p><strong>Sample ID:</strong> SMPL-12346</p>
                <p><strong>Sample Type:</strong> Blood</p>
                <p><strong>Priority:</strong> Normal</p>
                <button className="btn-primary" onClick={() => { setSelectedTest('Lipid Profile - Mary Johnson'); setActivePage('processing'); }}>
                  Start Processing
                </button>
              </div>

              <div className="test-card card">
                <div className="test-header">
                  <h3>Blood Sugar - Fasting</h3>
                  <span className="status-badge urgent">Urgent</span>
                </div>
                <p><strong>Patient:</strong> Ritu Bogati</p>
                <p><strong>Patient ID:</strong> PAT-003</p>
                <p><strong>Ordered by:</strong> Dr. Sara Rai</p>
                <p><strong>Order Date:</strong> 16 Dec 2025, 7:00 AM</p>
                <p><strong>Sample ID:</strong> SMPL-12347</p>
                <p><strong>Sample Type:</strong> Blood</p>
                <p><strong>Priority:</strong> Urgent</p>
                <button className="btn-primary" onClick={() => { setSelectedTest('Blood Sugar - Robert Brown'); setActivePage('processing'); }}>
                  Start Processing
                </button>
              </div>

              <div className="test-card card">
                <div className="test-header">
                  <h3>Urine Analysis</h3>
                  <span className="status-badge pending">Sample Collected</span>
                </div>
                <p><strong>Patient:</strong> Sajan Vaidya</p>
                <p><strong>Patient ID:</strong> PAT-004</p>
                <p><strong>Ordered by:</strong> Dr. Alisha Panthi</p>
                <p><strong>Order Date:</strong> 16 Dec 2025, 9:00 AM</p>
                <p><strong>Sample ID:</strong> SMPL-12348</p>
                <p><strong>Sample Type:</strong> Urine</p>
                <p><strong>Priority:</strong> Normal</p>
                <button className="btn-primary" onClick={() => { setSelectedTest('Urine Analysis - Emma Wilson'); setActivePage('processing'); }}>
                  Start Processing
                </button>
              </div>
            </div>
          </div>
        )}

        {activePage === 'processing' && (
          <div className="page-container">
            <h1>Process Test & Upload Report</h1>
            
            <div className="processing-form card">
              <h2>Test: {selectedTest || 'Select Test'}</h2>
              
              <form>
                <div className="form-group">
                  <label>Sample ID</label>
                  <input type="text" placeholder="e.g., SMPL-12345" readOnly value="SMPL-12345" />
                </div>

                <div className="form-group">
                  <label>Patient Name</label>
                  <input type="text" readOnly value="John Doe" />
                </div>

                <div className="form-group">
                  <label>Test Type</label>
                  <input type="text" readOnly value="Complete Blood Count (CBC)" />
                </div>

                <div className="form-group">
                  <label>Processing Status</label>
                  <select>
                    <option>Sample Received</option>
                    <option>In Progress</option>
                    <option>Testing Complete</option>
                    <option>Quality Check</option>
                    <option>Ready for Report</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Test Results / Values</label>
                  <textarea rows="6" placeholder="Enter test results and values here..."></textarea>
                </div>

                <div className="form-group">
                  <label>Reference Range</label>
                  <textarea rows="3" placeholder="Normal reference ranges..."></textarea>
                </div>

                <div className="form-group">
                  <label>Upload Report (PDF)</label>
                  <input type="file" accept=".pdf" />
                </div>

                <div className="form-group">
                  <label>Technician Notes</label>
                  <textarea rows="4" placeholder="Any observations or additional notes..."></textarea>
                </div>

                <div className="form-group">
                  <label>Verified By</label>
                  <input type="text" placeholder="Senior Technician Name" />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-primary">Upload Report</button>
                  <button type="button" className="btn-secondary">Save as Draft</button>
                  <button type="button" className="btn-secondary" onClick={() => setActivePage('dashboard')}>Cancel</button>
                </div>
              </form>
            </div>

            <div className="in-progress-tests">
              <h2>Currently Processing</h2>
              <div className="test-card card">
                <h3>Thyroid Profile - Miachel Chettri</h3>
                <p>Status: Quality Check</p>
                <p>Started: 16 Dec 2025, 9:30 AM</p>
                <button className="btn-secondary">Continue</button>
              </div>
            </div>
          </div>
        )}

        {activePage === 'completed' && (
          <div className="page-container">
            <h1>Completed Tests</h1>
            
            <div className="tests-list">
              <div className="test-card card">
                <div className="test-header">
                  <h3>Complete Blood Count (CBC)</h3>
                  <span className="status-badge completed">Report Uploaded</span>
                </div>
                <p><strong>Patient:</strong> Suraj Tamang</p>
                <p><strong>Sample ID:</strong> SMPL-12340</p>
                <p><strong>Ordered by:</strong> Dr. Sara Rai</p>
                <p><strong>Completed:</strong> 16 Dec 2025, 10:30 AM</p>
                <p><strong>Processed by:</strong> David Miller</p>
                <button className="btn-secondary">View Report</button>
              </div>

              <div className="test-card card">
                <div className="test-header">
                  <h3>Thyroid Profile</h3>
                  <span className="status-badge completed">Report Uploaded</span>
                </div>
                <p><strong>Patient:</strong> Neha Jha</p>
                <p><strong>Sample ID:</strong> SMPL-12341</p>
                <p><strong>Ordered by:</strong> Dr. Imran Ansari</p>
                <p><strong>Completed:</strong> 16 Dec 2025, 10:00 AM</p>
                <p><strong>Processed by:</strong> Maya Gurung</p>
                <button className="btn-secondary">View Report</button>
              </div>

              <div className="test-card card">
                <div className="test-header">
                  <h3>Chest X-Ray</h3>
                  <span className="status-badge completed">Report Uploaded</span>
                </div>
                <p><strong>Patient:</strong> Arya Tamang</p>
                <p><strong>Sample ID:</strong> SMPL-12342</p>
                <p><strong>Ordered by:</strong> Dr. Sara Rai</p>
                <p><strong>Completed:</strong> 15 Dec 2025, 4:00 PM</p>
                <p><strong>Processed by:</strong> David Miller</p>
                <button className="btn-secondary">View Report</button>
              </div>
            </div>
          </div>
        )}

        {activePage === 'samples' && (
          <div className="page-container">
            <h1>Sample Tracking</h1>
            
            <div className="samples-list">
              <div className="sample-card card">
                <h3>Sample ID: SMPL-12345</h3>
                <p><strong>Patient:</strong> John Doe</p>
                <p><strong>Test:</strong> Complete Blood Count (CBC)</p>
                <p><strong>Sample Type:</strong> Blood</p>
                <p><strong>Collection Date:</strong> 16 Dec 2025, 8:00 AM</p>
                <p><strong>Collection Point:</strong> Room 101</p>
                <p><strong>Received in Lab:</strong> 16 Dec 2025, 8:15 AM</p>
                <p><strong>Current Status:</strong> <span className="status-badge pending">Awaiting Processing</span></p>
                <p><strong>Storage Location:</strong> Refrigerator A2</p>
              </div>

              <div className="sample-card card">
                <h3>Sample ID: SMPL-12346</h3>
                <p><strong>Patient:</strong> Mary Johnson</p>
                <p><strong>Test:</strong> Lipid Profile</p>
                <p><strong>Sample Type:</strong> Blood</p>
                <p><strong>Collection Date:</strong> 16 Dec 2025, 7:30 AM</p>
                <p><strong>Collection Point:</strong> OPD</p>
                <p><strong>Received in Lab:</strong> 16 Dec 2025, 7:45 AM</p>
                <p><strong>Current Status:</strong> <span className="status-badge pending">Awaiting Processing</span></p>
                <p><strong>Storage Location:</strong> Refrigerator A3</p>
              </div>

              <div className="sample-card card">
                <h3>Sample ID: SMPL-12347</h3>
                <p><strong>Patient:</strong> Robert Brown</p>
                <p><strong>Test:</strong> Blood Sugar - Fasting</p>
                <p><strong>Sample Type:</strong> Blood</p>
                <p><strong>Collection Date:</strong> 16 Dec 2025, 7:00 AM</p>
                <p><strong>Collection Point:</strong> Room 103</p>
                <p><strong>Received in Lab:</strong> 16 Dec 2025, 7:10 AM</p>
                <p><strong>Current Status:</strong> <span className="status-badge processing">Processing</span></p>
                <p><strong>Storage Location:</strong> Station 1</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default LabTechnicianDashboard