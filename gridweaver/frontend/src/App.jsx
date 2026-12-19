
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [devices, setDevices] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (activePage === 'Devices') {
      setLoading(true)
      setError('')

      fetch('http://localhost:8080/api/v1/devices')
        .then(response => {
          if (!response.ok) {
            throw new Error('Failed to fetch devices')
          }
          return response.json()
        })
        .then(data => {
          setDevices(data)
          setLoading(false)
        })
        .catch(() => {
          setError('Unable to load devices. Please check the backend.')
          setLoading(false)
        })
    }
  }, [activePage])

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">GridWeaver</h2>

        <p className="menu-title">MAIN MENU</p>

        <nav>
          {['Dashboard', 'Devices', 'Energy Readings', 'Alerts', 'Events'].map(page => (
            <a
              key={page}
              href="#"
              className={activePage === page ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault()
                setActivePage(page)
              }}
            >
              {page}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p>Microgrid Monitoring</p>
          <span>Version 1.0</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Navbar */}
        <header className="navbar">
          <div>
            <h2>{activePage}</h2>
            <p>Welcome to GridWeaver Energy Monitoring</p>
          </div>

          <div className="system-status">
            <span className="status-dot"></span>
            System Online
          </div>
        </header>

        {/* Dashboard Page */}
        {activePage === 'Dashboard' && (
          <section className="dashboard-content">

            <div className="page-heading">
              <h1>Energy Overview</h1>
              <p>Monitor your microgrid performance in real time.</p>
            </div>

            <div className="stats-grid">

              <div className="stat-card">
                <p>Energy Generation</p>
                <h2>0.0 kW</h2>
                <span>Power produced</span>
              </div>

              <div className="stat-card">
                <p>Energy Consumption</p>
                <h2>0.0 kW</h2>
                <span>Power consumed</span>
              </div>

              <div className="stat-card">
                <p>Battery Level</p>
                <h2>0%</h2>
                <span>Battery capacity</span>
              </div>

              <div className="stat-card">
                <p>Grid Status</p>
                <h2 className="online-text">Normal</h2>
                <span>Grid connection</span>
              </div>

            </div>

            <div className="bottom-grid">

              <div className="content-card">
                <h3>Energy Monitoring</h3>
                <p>Energy generation and consumption data will appear here.</p>
              </div>

              <div className="content-card">
                <h3>Recent Alerts</h3>
                <p>No alerts available.</p>
              </div>

            </div>

          </section>
        )}

        {/* Devices Page */}
        {activePage === 'Devices' && (
          <section className="dashboard-content">

            <div className="page-heading">
              <h1>Device Management</h1>
              <p>View and monitor all connected microgrid devices.</p>
            </div>

            <div className="content-card">
              <h3>All Devices</h3>

              {loading && <p>Loading devices...</p>}

              {error && <p>{error}</p>}

              {!loading && !error && devices.length === 0 && (
                <p>No devices found.</p>
              )}

              {!loading && !error && devices.length > 0 && (
                <div style={{ overflowX: 'auto', marginTop: '15px' }}>
                  <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    textAlign: 'left'
                  }}>
                    <thead>
                      <tr>
                        <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Device ID</th>
                        <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Name</th>
                        <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Type</th>
                        <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Power Output</th>
                        <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {devices.map(device => (
                        <tr key={device.id}>
                          <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                            {device.id}
                          </td>
                          <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                            {device.name}
                          </td>
                          <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                            {device.type}
                          </td>
                          <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                            {device.powerOutput} kW
                          </td>
                          <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                            <span style={{
                              color: device.status === 'ONLINE' ? 'green' : 'red',
                              fontWeight: 'bold'
                            }}>
                              {device.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </section>
        )}

        {/* Other Pages - Coming Soon */}
        {['Energy Readings', 'Alerts', 'Events'].includes(activePage) && (
          <section className="dashboard-content">
            <div className="page-heading">
              <h1>{activePage}</h1>
              <p>Monitor your microgrid {activePage.toLowerCase()}.</p>
            </div>

            <div className="content-card">
              <h3>{activePage}</h3>
              <p>This section is under development.</p>
            </div>
          </section>
        )}

      </main>
    </div>
  )
}

export default App
