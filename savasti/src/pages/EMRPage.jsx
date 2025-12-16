function EMRPage({ role }) {
  return (
    <div className="page-container">
      <h1>Electronic Medical Records</h1>

      <div className="emr-container">
        <div className="patient-summary card">
          <h2>Patient Information</h2>
          <p><strong>Name:</strong> John Doe</p>
          <p><strong>Age:</strong> 35 years</p>
          <p><strong>Blood Group:</strong> O+</p>
          <p><strong>Allergies:</strong> Penicillin</p>
          <p><strong>Chronic Conditions:</strong> Hypertension</p>
        </div>

        <div className="medical-timeline">
          <h2>Medical History Timeline</h2>

          <div className="timeline-item">
            <div className="timeline-date">15 Dec 2025</div>
            <div className="timeline-content card">
              <h3>General Consultation - Dr. Sarah Smith</h3>
              <p><strong>Diagnosis:</strong> Common Cold</p>
              <p><strong>Symptoms:</strong> Fever, Cough, Runny nose</p>
              <p><strong>Vitals:</strong></p>
              <ul>
                <li>BP: 120/80 mmHg</li>
                <li>Temp: 99.5°F</li>
                <li>Pulse: 78 bpm</li>
                <li>Weight: 70 kg</li>
              </ul>
              <p><strong>Prescription:</strong> Paracetamol 500mg, 3 times daily</p>
              <p><strong>Notes:</strong> Rest advised for 3 days</p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-date">10 Dec 2025</div>
            <div className="timeline-content card">
              <h3>Follow-up - Dr. Mike Johnson</h3>
              <p><strong>Diagnosis:</strong> Hypertension - Under Control</p>
              <p><strong>Vitals:</strong></p>
              <ul>
                <li>BP: 118/78 mmHg</li>
                <li>Temp: 98.6°F</li>
                <li>Pulse: 72 bpm</li>
              </ul>
              <p><strong>Prescription:</strong> Continue current medication</p>
              <p><strong>Lab Tests Ordered:</strong> Lipid Profile</p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-date">01 Dec 2025</div>
            <div className="timeline-content card">
              <h3>Skin Consultation - Dr. Emily Brown</h3>
              <p><strong>Diagnosis:</strong> Eczema</p>
              <p><strong>Symptoms:</strong> Dry, itchy skin patches</p>
              <p><strong>Prescription:</strong> Hydrocortisone cream, Apply twice daily</p>
              <p><strong>Follow-up:</strong> After 2 weeks</p>
            </div>
          </div>
        </div>

        <div className="documents-section">
          <h2>Uploaded Documents</h2>
          <div className="document-list">
            <div className="document-item card">
              <p><strong>Blood Test Report</strong></p>
              <p>Date: 15 Dec 2025</p>
              <button className="btn-secondary">View</button>
            </div>
            <div className="document-item card">
              <p><strong>X-Ray Chest</strong></p>
              <p>Date: 10 Dec 2025</p>
              <button className="btn-secondary">View</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EMRPage