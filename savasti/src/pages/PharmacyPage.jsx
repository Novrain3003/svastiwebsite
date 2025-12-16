import { useState } from 'react'

function PharmacyPage({ role }) {
  const [view, setView] = useState('prescriptions')

  return (
    <div className="page-container">
      <h1>Pharmacy</h1>

      <div className="page-actions">
        <button onClick={() => setView('prescriptions')} className={view === 'prescriptions' ? 'btn-active' : 'btn-secondary'}>
          My Prescriptions
        </button>
        <button onClick={() => setView('orders')} className={view === 'orders' ? 'btn-active' : 'btn-secondary'}>
          Medicine Orders
        </button>
      </div>

      {view === 'prescriptions' && (
        <div className="prescriptions-list">
          <div className="prescription-card card">
            <div className="prescription-header">
              <h3>Prescription #12345</h3>
              <span className="status-badge active">Active</span>
            </div>
            <p><strong>Prescribed by:</strong> Dr. Sarah Smith</p>
            <p><strong>Date:</strong> 15 Dec 2025</p>
            <div className="medicine-list">
              <h4>Medicines:</h4>
              <div className="medicine-item">
                <p><strong>Paracetamol 500mg</strong></p>
                <p>Dosage: 1 tablet, 3 times daily</p>
                <p>Duration: 5 days</p>
              </div>
              <div className="medicine-item">
                <p><strong>Cetirizine 10mg</strong></p>
                <p>Dosage: 1 tablet, Once daily</p>
                <p>Duration: 7 days</p>
              </div>
            </div>
            <button className="btn-primary">Order Medicines</button>
            <button className="btn-secondary">View Details</button>
          </div>

          <div className="prescription-card card">
            <div className="prescription-header">
              <h3>Prescription #12344</h3>
              <span className="status-badge completed">Completed</span>
            </div>
            <p><strong>Prescribed by:</strong> Dr. Mike Johnson</p>
            <p><strong>Date:</strong> 01 Dec 2025</p>
            <div className="medicine-list">
              <h4>Medicines:</h4>
              <div className="medicine-item">
                <p><strong>Amlodipine 5mg</strong></p>
                <p>Dosage: 1 tablet, Once daily</p>
                <p>Duration: 30 days</p>
              </div>
            </div>
            <button className="btn-secondary">Reorder</button>
          </div>
        </div>
      )}

      {view === 'orders' && (
        <div className="orders-list">
          <div className="order-card card">
            <div className="order-header">
              <h3>Order #ORD-456</h3>
              <span className="status-badge processing">Processing</span>
            </div>
            <p><strong>Order Date:</strong> 15 Dec 2025</p>
            <p><strong>Prescription:</strong> #12345</p>
            <div className="medicine-list">
              <h4>Items:</h4>
              <div className="medicine-item">
                <p>Paracetamol 500mg - Qty: 15 tablets</p>
              </div>
              <div className="medicine-item">
                <p>Cetirizine 10mg - Qty: 7 tablets</p>
              </div>
            </div>
            <p><strong>Total Amount:</strong> ₹250</p>
            <p><strong>Delivery:</strong> Expected by 17 Dec 2025</p>
            <button className="btn-secondary">Track Order</button>
          </div>

          <div className="order-card card">
            <div className="order-header">
              <h3>Order #ORD-455</h3>
              <span className="status-badge completed">Delivered</span>
            </div>
            <p><strong>Order Date:</strong> 01 Dec 2025</p>
            <p><strong>Prescription:</strong> #12344</p>
            <div className="medicine-list">
              <h4>Items:</h4>
              <div className="medicine-item">
                <p>Amlodipine 5mg - Qty: 30 tablets</p>
              </div>
            </div>
            <p><strong>Total Amount:</strong> ₹180</p>
            <p><strong>Delivered on:</strong> 02 Dec 2025</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default PharmacyPage