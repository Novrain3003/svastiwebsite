function LabPage({ role }) {
  return (
    <div className="page-container">
      <h1>Laboratory Tests & Reports</h1>

      <div className="lab-overview">
        <div className="card">
          <h3>Pending Tests</h3>
          <p className="stat-number">2</p>
        </div>
        <div className="card">
          <h3>Completed Tests</h3>
          <p className="stat-number">8</p>
        </div>
      </div>

      <div className="lab-tests-list">
        <h2>Test History</h2>

        <div className="lab-test-card card">
          <div className="test-header">
            <h3>Complete Blood Count (CBC)</h3>
            <span className="status-badge completed">Completed</span>
          </div>
          <p><strong>Ordered by:</strong> Dr. Sarah Smith</p>
          <p><strong>Test Date:</strong> 15 Dec 2025</p>
          <p><strong>Sample Collected:</strong> 15 Dec 2025, 9:00 AM</p>
          <p><strong>Report Date:</strong> 15 Dec 2025, 6:00 PM</p>
          <button className="btn-primary">View Report</button>
          <button className="btn-secondary">Download</button>
        </div>

        <div className="lab-test-card card">
          <div className="test-header">
            <h3>Lipid Profile</h3>
            <span className="status-badge pending">Sample Pending</span>
          </div>
          <p><strong>Ordered by:</strong> Dr. Mike Johnson</p>
          <p><strong>Test Date:</strong> 16 Dec 2025</p>
          <p><strong>Sample Collection:</strong> Visit lab before 10:00 AM</p>
          <p><strong>Instructions:</strong> Fasting required (12 hours)</p>
        </div>

        <div className="lab-test-card card">
          <div className="test-header">
            <h3>Blood Sugar - Fasting</h3>
            <span className="status-badge processing">Processing</span>
          </div>
          <p><strong>Ordered by:</strong> Dr. Sarah Smith</p>
          <p><strong>Test Date:</strong> 16 Dec 2025</p>
          <p><strong>Sample Collected:</strong> 16 Dec 2025, 8:00 AM</p>
          <p><strong>Expected Report:</strong> 16 Dec 2025, 5:00 PM</p>
        </div>

        <div className="lab-test-card card">
          <div className="test-header">
            <h3>Chest X-Ray</h3>
            <span className="status-badge completed">Completed</span>
          </div>
          <p><strong>Ordered by:</strong> Dr. Mike Johnson</p>
          <p><strong>Test Date:</strong> 10 Dec 2025</p>
          <p><strong>Report Date:</strong> 10 Dec 2025</p>
          <button className="btn-primary">View Report</button>
          <button className="btn-secondary">Download</button>
        </div>
      </div>
    </div>
  )
}

export default LabPage