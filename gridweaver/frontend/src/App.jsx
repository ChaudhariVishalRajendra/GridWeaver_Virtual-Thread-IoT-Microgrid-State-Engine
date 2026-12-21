
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [devices, setDevices] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [readings, setReadings] = useState([])
  const [readingsLoading, setReadingsLoading] = useState(false)
  const [readingsError, setReadingsError] = useState('')
  const [dashboard, setDashboard] = useState(null)
  const [dashboardLoading, setDashboardLoading] = useState(false)
  const [dashboardError, setDashboardError] = useState('')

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


  useEffect(() => {
  if (activePage === 'Energy Readings') {
    setReadingsLoading(true)
    setReadingsError('')

    fetch('http://localhost:8080/api/v1/readings')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch readings')
        }
        return response.json()
      })
      .then(data => {
        setReadings(data)
        setReadingsLoading(false)
      })
      .catch(() => {
        setReadingsError('Unable to load energy readings. Please check the backend.')
        setReadingsLoading(false)
      })
  }
}, [activePage])

useEffect(() => {
  if (activePage === 'Dashboard') {
    setDashboardLoading(true)
    setDashboardError('')

    fetch('http://localhost:8080/api/v1/dashboard/summary')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch dashboard data')
        }
        return response.json()
      })
      .then(data => {
        setDashboard(data)
        setDashboardLoading(false)
      })
      .catch(() => {
        setDashboardError('Unable to load dashboard data. Please check the backend.')
        setDashboardLoading(false)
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
      <p>Monitor your microgrid performance.</p>
    </div>

    <div className="stats-grid">

      <div className="stat-card">
  <p>Energy Generation</p>
  <h2>
    {dashboardLoading ? 'Loading...' : dashboardError ? '--' : dashboard ? `${dashboard.totalGeneration} kW` : '--'}
  </h2>
  <span>Power produced</span>
</div>

<div className="stat-card">
  <p>Energy Consumption</p>
  <h2>
    {dashboardLoading ? 'Loading...' : dashboardError ? '--' : dashboard ? `${dashboard.totalConsumption} kW` : '--'}
  </h2>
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
      
{/* Energy Readings Page */}
{activePage === 'Energy Readings' && (
  <section className="dashboard-content">

    <div className="page-heading">
      <h1>Energy Readings</h1>
      <p>Monitor energy generation and consumption.</p>
    </div>

    <div className="content-card">
      <h3>All Energy Readings</h3>

      {readingsLoading && <p>Loading energy readings...</p>}

      {readingsError && <p>{readingsError}</p>}

      {!readingsLoading && !readingsError && readings.length === 0 && (
        <p>No energy readings found.</p>
      )}

      {!readingsLoading && !readingsError && readings.length > 0 && (
        <div style={{ overflowX: 'auto', marginTop: '15px' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            textAlign: 'left'
          }}>
            <thead>
              <tr>
                <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Reading ID</th>
                <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Device Name</th>
                <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Reading Type</th>
                <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Power</th>
                <th style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>Energy</th>
              </tr>
            </thead>

            <tbody>
              {readings.map(reading => (
                <tr key={reading.id}>
                  <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                    {reading.id}
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                    {reading.deviceName}
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                    {reading.readingType}
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                    {reading.power} kW
                  </td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>
                    {reading.energy} kWh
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

{/* Alerts and Events Pages */}
{['Alerts', 'Events'].includes(activePage) && (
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

       
      </main>
    </div>
  )
}

export default App
