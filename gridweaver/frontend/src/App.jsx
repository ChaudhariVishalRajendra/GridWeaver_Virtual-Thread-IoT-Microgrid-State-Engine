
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
  const [alerts, setAlerts] = useState([])
  const [alertsLoading, setAlertsLoading] = useState(false)
  const [alertsError, setAlertsError] = useState('')
  const [events, setEvents] = useState([])
  const [eventsLoading, setEventsLoading] = useState(false)
  const [eventsError, setEventsError] = useState('')
  const [microgridStatus, setMicrogridStatus] = useState(null)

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

// Alerts API
useEffect(() => {
  if (activePage === 'Alerts') {
    setAlertsLoading(true)
    setAlertsError('')

    fetch('http://localhost:8080/api/v1/alerts')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch alerts')
        }
        return response.json()
      })
      .then(data => {
        setAlerts(data)
      })
      .catch(error => {
        setAlertsError(error.message)
      })
      .finally(() => {
        setAlertsLoading(false)
      })
  }
}, [activePage])

// Events API
useEffect(() => {
  if (activePage === 'Events') {
    setEventsLoading(true)
    setEventsError('')

    fetch('http://localhost:8080/api/v1/events')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch events')
        }
        return response.json()
      })
      .then(data => {
        setEvents(data)
      })
      .catch(error => {
        setEventsError(error.message)
      })
      .finally(() => {
        setEventsLoading(false)
      })
  }
}, [activePage])

useEffect(() => {
  if (activePage === 'Dashboard') {
    fetch('http://localhost:8080/api/v1/microgrid/status')
      .then(response => response.json())
      .then(data => setMicrogridStatus(data))
      .catch(error => console.error('Error fetching microgrid status:', error))
  }
}, [activePage])

const resolveAlert = async (id) => {
  try {
    const response = await fetch(
      `http://localhost:8080/api/v1/alerts/${id}/resolve`,
      {
        method: 'PUT'
      }
    )

    if (!response.ok) {
      throw new Error('Failed to resolve alert')
    }

    const updatedAlert = await response.json()

    setAlerts(previousAlerts =>
      previousAlerts.map(alert =>
        alert.id === updatedAlert.id ? updatedAlert : alert
      )
    )

  } catch (error) {
    setAlertsError('Unable to resolve alert. Please check the backend.')
  }
}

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
  <span
    className="status-dot"
    style={{
      backgroundColor:
        microgridStatus?.systemStatus === 'NORMAL'
          ? 'green'
          : microgridStatus?.systemStatus === 'WARNING'
          ? 'orange'
          : microgridStatus?.systemStatus === 'CRITICAL'
          ? 'red'
          : 'gray'
    }}
  ></span>
  {microgridStatus ? microgridStatus.systemStatus : 'Checking Status...'}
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
  <p>Online Devices</p>
  <h2>
    {microgridStatus ? microgridStatus.onlineDevices : '--'}
  </h2>
  <span>Devices currently online</span>
</div>

<div className="stat-card">
  <p>Offline Devices</p>
  <h2 style={{ color: 'red' }}>
    {microgridStatus ? microgridStatus.offlineDevices : '--'}
  </h2>
  <span>Devices currently offline</span>
</div>

<div className="stat-card">
  <p>Microgrid Status</p>
  <h2 style={{
    color:
      microgridStatus?.systemStatus === 'NORMAL'
        ? 'green'
        : microgridStatus?.systemStatus === 'WARNING'
        ? 'orange'
        : microgridStatus?.systemStatus === 'CRITICAL'
        ? 'red'
        : 'gray'
  }}>
    {microgridStatus ? microgridStatus.systemStatus : 'Loading...'}
  </h2>
  <span>
    {microgridStatus
      ? `${microgridStatus.offlineDevices} devices offline`
      : 'Checking system status'}
  </span>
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

{/* Alerts Page */}
{activePage === 'Alerts' && (
  <section className="dashboard-content">

    <div className="page-heading">
      <h1>Alerts</h1>
      <p>Monitor your microgrid alerts.</p>
    </div>

    <div className="content-card">
      {alertsLoading ? (
        <p>Loading alerts...</p>
      ) : alertsError ? (
        <p>{alertsError}</p>
      ) : alerts.length === 0 ? (
        <p>No alerts available.</p>
      ) : (
        <table>
          <thead>
  <tr>
    <th>Alert ID</th>
    <th>Title</th>
    <th>Message</th>
    <th>Severity</th>
    <th>Status</th>
    <th>Action</th>
  </tr>
</thead>

          <tbody>
  {alerts.map(alert => (
    <tr key={alert.id}>
      <td>{alert.id}</td>
      <td>{alert.title}</td>
      <td>{alert.message}</td>
      <td>{alert.severity}</td>
      <td>{alert.status}</td>
      <td>
        {alert.status === 'ACTIVE' ? (
          <button onClick={() => resolveAlert(alert.id)}>
            Resolve
          </button>
        ) : (
          'Completed'
        )}
      </td>
    </tr>
  ))}
</tbody>
        </table>
      )}
    </div>

  </section>
)}

{/* Events Page */}
{activePage === 'Events' && (
  <section className="dashboard-content">

    <div className="page-heading">
      <h1>Events</h1>
      <p>Monitor your microgrid event history.</p>
    </div>

    <div className="content-card">

      {eventsLoading ? (
        <p>Loading events...</p>
      ) : eventsError ? (
        <p>{eventsError}</p>
      ) : events.length === 0 ? (
        <p>No events available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Event ID</th>
              <th>Event Type</th>
              <th>Description</th>
              <th>Device Name</th>
              <th>Timestamp</th>
            </tr>
          </thead>

          <tbody>
            {events.map(event => (
              <tr key={event.id}>
                <td>{event.id}</td>
                <td>{event.eventType}</td>
                <td>{event.description}</td>
                <td>{event.deviceName}</td>
                <td>{event.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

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
