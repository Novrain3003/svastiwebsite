import { useState } from 'react'
import NotificationsPage from "./NotificationPages"
import AnalyticsPage from './AnalyticsPage'

function PharmacistDashboard({ onLogout }) {
  const [activePage, setActivePage] = useState('dashboard')
  const [selectedPrescription, setSelectedPrescription] = useState(null)

  return (
    <div className="dashboard-container">
      <nav className="sidebar">
        <h2>Svasti</h2>
        <p className="user-info">Pharmacist: Lisa Anderson</p>
        <ul className="nav-menu">
          <li onClick={() => setActivePage('dashboard')} className={activePage === 'dashboard' ? 'active' : ''}>
            Dashboard
          </li>
          <li onClick={() => setActivePage('prescriptions')} className={activePage === 'prescriptions' ? 'active' : ''}>
            Prescriptions
          </li>
          <li onClick={() => setActivePage('orders')} className={activePage === 'orders' ? 'active' : ''}>
            Medicine Orders
          </li>
          <li onClick={() => setActivePage('inventory')} className={activePage === 'inventory' ? 'active' : ''}>
            Inventory
          </li>
          <li onClick={() => setActivePage('notifications')} className={activePage === 'notifications' ? 'active' : ''}>
            Notifications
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
            <h1>Welcome, Pharmacist Lisa Anderson</h1>
            
            <div className="dashboard-grid">
              <div className="card">
                <h3>Pending Prescriptions</h3>
                <p className="stat-number">12</p>
              </div>
              <div className="card">
                <h3>Orders in Progress</h3>
                <p className="stat-number">8</p>
              </div>
              <div className="card">
                <h3>Completed Today</h3>
                <p className="stat-number">25</p>
              </div>
              <div className="card">
                <h3>Low Stock Items</h3>
                <p className="stat-number">5</p>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="card">
                <h3>Pending Prescriptions</h3>
                <div className="prescription-queue-item">
                  <p><strong>Prescription #12345</strong></p>
                  <p>Patient: John Doe</p>
                  <p>Doctor: Dr. Sarah Smith</p>
                  <p>Medicines: 2 items</p>
                  <button className="btn-primary" onClick={() => { setSelectedPrescription('12345'); setActivePage('prescriptions'); }}>
                    Process
                  </button>
                </div>
                <div className="prescription-queue-item">
                  <p><strong>Prescription #12346</strong></p>
                  <p>Patient: Mary Johnson</p>
                  <p>Doctor: Dr. Mike Johnson</p>
                  <p>Medicines: 3 items</p>
                  <button className="btn-primary" onClick={() => { setSelectedPrescription('12346'); setActivePage('prescriptions'); }}>
                    Process
                  </button>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('prescriptions')}>
                  View All Prescriptions
                </button>
              </div>

              <div className="card">
                <h3>Quick Actions</h3>
                <button className="action-btn" onClick={() => setActivePage('prescriptions')}>
                  Fulfill Prescription
                </button>
                <button className="action-btn" onClick={() => setActivePage('inventory')}>
                  Update Inventory
                </button>
                <button className="action-btn" onClick={() => setActivePage('orders')}>
                  Track Orders
                </button>
              </div>

              <div className="card">
                <h3>Low Stock Alerts</h3>
                <div className="alert-item">
                  <p><strong>Paracetamol 500mg</strong></p>
                  <p>Current Stock: 50 tablets</p>
                  <p>Threshold: 100 tablets</p>
                </div>
                <div className="alert-item">
                  <p><strong>Amoxicillin 250mg</strong></p>
                  <p>Current Stock: 30 capsules</p>
                  <p>Threshold: 100 capsules</p>
                </div>
                <div className="alert-item">
                  <p><strong>Cetirizine 10mg</strong></p>
                  <p>Current Stock: 25 tablets</p>
                  <p>Threshold: 50 tablets</p>
                </div>
                <button className="btn-secondary" onClick={() => setActivePage('inventory')}>
                  View Inventory
                </button>
              </div>

              <div className="card">
                <h3>Today's Dispensed Medicines</h3>
                <div className="dispensed-item">
                  <p><strong>Paracetamol 500mg</strong></p>
                  <p>Quantity: 150 tablets</p>
                  <p>Prescriptions: 10</p>
                </div>
                <div className="dispensed-item">
                  <p><strong>Amlodipine 5mg</strong></p>
                  <p>Quantity: 90 tablets</p>
                  <p>Prescriptions: 3</p>
                </div>
                <div className="dispensed-item">
                  <p><strong>Metformin 500mg</strong></p>
                  <p>Quantity: 120 tablets</p>
                  <p>Prescriptions: 4</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === 'prescriptions' && (
          <div className="page-container">
            <h1>Prescriptions</h1>
            
            <div className="prescriptions-list">
              <div className="prescription-card card">
                <div className="prescription-header">
                  <h3>Prescription #12345</h3>
                  <span className="status-badge pending">Pending</span>
                </div>
                <p><strong>Patient:</strong> John Doe</p>
                <p><strong>Patient ID:</strong> PAT-001</p>
                <p><strong>Doctor:</strong> Dr. Sarah Smith</p>
                <p><strong>Date:</strong> 15 Dec 2025</p>
                
                <div className="medicine-list">
                  <h4>Medicines Prescribed:</h4>
                  <div className="medicine-item">
                    <p><strong>Paracetamol 500mg</strong></p>
                    <p>Quantity: 15 tablets</p>
                    <p>Dosage: 1 tablet, 3 times daily</p>
                    <p>Duration: 5 days</p>
                    <p>Instructions: After meals</p>
                    <p>Stock Status: <span className="status-available">Available</span></p>
                  </div>
                  <div className="medicine-item">
                    <p><strong>Cetirizine 10mg</strong></p>
                    <p>Quantity: 7 tablets</p>
                    <p>Dosage: 1 tablet, Once daily</p>
                    <p>Duration: 7 days</p>
                    <p>Instructions: Before bedtime</p>
                    <p>Stock Status: <span className="status-available">Available</span></p>
                  </div>
                </div>

                <div className="prescription-actions">
                  <button className="btn-primary">Fulfill Prescription</button>
                  <button className="btn-secondary">Print</button>
                  <button className="btn-secondary">Contact Patient</button>
                </div>
              </div>

              <div className="prescription-card card">
                <div className="prescription-header">
                  <h3>Prescription #12346</h3>
                  <span className="status-badge processing">Processing</span>
                </div>
                <p><strong>Patient:</strong> Mary Johnson</p>
                <p><strong>Patient ID:</strong> PAT-002</p>
                <p><strong>Doctor:</strong> Dr. Mike Johnson</p>
                <p><strong>Date:</strong> 16 Dec 2025</p>
                
                <div className="medicine-list">
                  <h4>Medicines Prescribed:</h4>
                  <div className="medicine-item">
                    <p><strong>Amlodipine 5mg</strong></p>
                    <p>Quantity: 30 tablets</p>
                    <p>Dosage: 1 tablet, Once daily</p>
                    <p>Duration: 30 days</p>
                    <p>Stock Status: <span className="status-available">Available</span></p>
                  </div>
                  <div className="medicine-item">
                    <p><strong>Atorvastatin 10mg</strong></p>
                    <p>Quantity: 30 tablets</p>
                    <p>Dosage: 1 tablet, Once daily at night</p>
                    <p>Duration: 30 days</p>
                    <p>Stock Status: <span className="status-available">Available</span></p>
                  </div>
                  <div className="medicine-item">
                    <p><strong>Aspirin 75mg</strong></p>
                    <p>Quantity: 30 tablets</p>
                    <p>Dosage: 1 tablet, Once daily</p>
                    <p>Duration: 30 days</p>
                    <p>Stock Status: <span className="status-low">Low Stock</span></p>
                  </div>
                </div>

                <div className="prescription-actions">
                  <button className="btn-secondary">Continue Processing</button>
                  <button className="btn-secondary">Print</button>
                </div>
              </div>

              <div className="prescription-card card">
                <div className="prescription-header">
                  <h3>Prescription #12344</h3>
                  <span className="status-badge completed">Fulfilled</span>
                </div>
                <p><strong>Patient:</strong> Robert Brown</p>
                <p><strong>Patient ID:</strong> PAT-003</p>
                <p><strong>Doctor:</strong> Dr. Sarah Smith</p>
                <p><strong>Date:</strong> 15 Dec 2025</p>
                <p><strong>Fulfilled by:</strong> Lisa Anderson</p>
                <p><strong>Fulfilled on:</strong> 15 Dec 2025, 2:30 PM</p>
                
                <div className="prescription-actions">
                  <button className="btn-secondary">View Details</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === 'orders' && (
          <div className="page-container">
            <h1>Medicine Orders</h1>
            
            <div className="orders-list">
              <div className="order-card card">
                <div className="order-header">
                  <h3>Order #ORD-456</h3>
                  <span className="status-badge processing">Packing</span>
                </div>
                <p><strong>Patient:</strong> John Doe</p>
                <p><strong>Order Date:</strong> 15 Dec 2025, 3:00 PM</p>
                <p><strong>Prescription:</strong> #12345</p>
                <p><strong>Delivery Type:</strong> Home Delivery</p>
                
                <div className="medicine-list">
                  <h4>Order Items:</h4>
                  <div className="medicine-item">
                    <p>Paracetamol 500mg - Qty: 15 tablets - ₹75</p>
                  </div>
                  <div className="medicine-item">
                    <p>Cetirizine 10mg - Qty: 7 tablets - ₹35</p>
                  </div>
                </div>

                <p><strong>Total Amount:</strong> ₹110</p>
                <p><strong>Payment Status:</strong> <span className="status-completed">Paid</span></p>
                <p><strong>Expected Delivery:</strong> 17 Dec 2025</p>
                
                <div className="order-actions">
                  <button className="btn-primary">Mark as Dispatched</button>
                  <button className="btn-secondary">Print Invoice</button>
                  <button className="btn-secondary">Contact Patient</button>
                </div>
              </div>

              <div className="order-card card">
                <div className="order-header">
                  <h3>Order #ORD-457</h3>
                  <span className="status-badge pending">Pending</span>
                </div>
                <p><strong>Patient:</strong> Mary Johnson</p>
                <p><strong>Order Date:</strong> 16 Dec 2025, 10:00 AM</p>
                <p><strong>Prescription:</strong> #12346</p>
                <p><strong>Delivery Type:</strong> Pickup</p>
                
                <div className="medicine-list">
                  <h4>Order Items:</h4>
                  <div className="medicine-item">
                    <p>Amlodipine 5mg - Qty: 30 tablets - ₹150</p>
                  </div>
                  <div className="medicine-item">
                    <p>Atorvastatin 10mg - Qty: 30 tablets - ₹200</p>
                  </div>
                  <div className="medicine-item">
                    <p>Aspirin 75mg - Qty: 30 tablets - ₹90</p>
                  </div>
                </div>

                <p><strong>Total Amount:</strong> ₹440</p>
                <p><strong>Payment Status:</strong> <span className="status-pending">Pending</span></p>
                
                <div className="order-actions">
                  <button className="btn-primary">Start Processing</button>
                  <button className="btn-secondary">Contact Patient</button>
                </div>
              </div>

              <div className="order-card card">
                <div className="order-header">
                  <h3>Order #ORD-455</h3>
                  <span className="status-badge completed">Delivered</span>
                </div>
                <p><strong>Patient:</strong> Robert Brown</p>
                <p><strong>Order Date:</strong> 14 Dec 2025</p>
                <p><strong>Prescription:</strong> #12344</p>
                <p><strong>Delivered on:</strong> 15 Dec 2025, 4:00 PM</p>
                <p><strong>Total Amount:</strong> ₹180</p>
                
                <div className="order-actions">
                  <button className="btn-secondary">View Details</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === 'inventory' && (
          <div className="page-container">
            <h1>Inventory Management</h1>
            
            <div className="inventory-filters">
              <button className="filter-btn">All Items</button>
              <button className="filter-btn">Low Stock</button>
              <button className="filter-btn">Out of Stock</button>
              <button className="filter-btn">Expiring Soon</button>
            </div>

            <div className="inventory-list">
              <div className="inventory-card card">
                <h3>Paracetamol 500mg</h3>
                <p><strong>Category:</strong> Analgesic</p>
                <p><strong>Manufacturer:</strong> ABC Pharma</p>
                <p><strong>Current Stock:</strong> 50 tablets</p>
                <p><strong>Minimum Stock:</strong> 100 tablets</p>
                <p><strong>Unit Price:</strong> ₹5 per tablet</p>
                <p><strong>Batch Number:</strong> BATCH-2024-001</p>
                <p><strong>Expiry Date:</strong> 30 Jun 2026</p>
                <p><strong>Status:</strong> <span className="status-low">Low Stock</span></p>
                <div className="inventory-actions">
                  <button className="btn-primary">Add Stock</button>
                  <button className="btn-secondary">View History</button>
                </div>
              </div>

              <div className="inventory-card card">
                <h3>Amoxicillin 250mg</h3>
                <p><strong>Category:</strong> Antibiotic</p>
                <p><strong>Manufacturer:</strong> XYZ Pharma</p>
                <p><strong>Current Stock:</strong> 30 capsules</p>
                <p><strong>Minimum Stock:</strong> 100 capsules</p>
                <p><strong>Unit Price:</strong> ₹8 per capsule</p>
                <p><strong>Batch Number:</strong> BATCH-2024-002</p>
                <p><strong>Expiry Date:</strong> 15 May 2026</p>
                <p><strong>Status:</strong> <span className="status-low">Low Stock</span></p>
                <div className="inventory-actions">
                  <button className="btn-primary">Add Stock</button>
                  <button className="btn-secondary">View History</button>
                </div>
              </div>

              <div className="inventory-card card">
                <h3>Amlodipine 5mg</h3>
                <p><strong>Category:</strong> Antihypertensive</p>
                <p><strong>Manufacturer:</strong> DEF Pharma</p>
                <p><strong>Current Stock:</strong> 500 tablets</p>
                <p><strong>Minimum Stock:</strong> 100 tablets</p>
                <p><strong>Unit Price:</strong> ₹5 per tablet</p>
                <p><strong>Batch Number:</strong> BATCH-2024-003</p>
                <p><strong>Expiry Date:</strong> 20 Aug 2026</p>
                <p><strong>Status:</strong> <span className="status-available">In Stock</span></p>
                <div className="inventory-actions">
                  <button className="btn-primary">Add Stock</button>
                  <button className="btn-secondary">View History</button>
                </div>
              </div>

              <div className="inventory-card card">
                <h3>Cetirizine 10mg</h3>
                <p><strong>Category:</strong> Antihistamine</p>
                <p><strong>Manufacturer:</strong> ABC Pharma</p>
                <p><strong>Current Stock:</strong> 25 tablets</p>
                <p><strong>Minimum Stock:</strong> 50 tablets</p>
                <p><strong>Unit Price:</strong> ₹5 per tablet</p>
                <p><strong>Batch Number:</strong> BATCH-2024-004</p>
                <p><strong>Expiry Date:</strong> 10 Jul 2026</p>
                <p><strong>Status:</strong> <span className="status-low">Low Stock</span></p>
                <div className="inventory-actions">
                  <button className="btn-primary">Add Stock</button>
                  <button className="btn-secondary">View History</button>
                </div>
              </div>

              <div className="inventory-card card">
                <h3>Metformin 500mg</h3>
                <p><strong>Category:</strong> Antidiabetic</p>
                <p><strong>Manufacturer:</strong> GHI Pharma</p>
                <p><strong>Current Stock:</strong> 300 tablets</p>
                <p><strong>Minimum Stock:</strong> 100 tablets</p>
                <p><strong>Unit Price:</strong> ₹6 per tablet</p>
                <p><strong>Batch Number:</strong> BATCH-2024-005</p>
                <p><strong>Expiry Date:</strong> 25 Sep 2026</p>
                <p><strong>Status:</strong> <span className="status-available">In Stock</span></p>
                <div className="inventory-actions">
                  <button className="btn-primary">Add Stock</button>
                  <button className="btn-secondary">View History</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activePage === 'notifications' && <NotificationsPage role="pharmacist" />}
        {activePage === 'analytics' && <AnalyticsPage role="pharmacist" />}
      </main>
    </div>
  )
}

export default PharmacistDashboard