
import './App.css'

function App() {
  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">GridWeaver</h2>

        <p className="menu-title">MAIN MENU</p>

        <nav>
          <a href="#" className="active">Dashboard</a>
          <a href="#">Devices</a>
          <a href="#">Energy Readings</a>
          <a href="#">Alerts</a>
          <a href="#">Events</a>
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
            <h2>Dashboard</h2>
            <p>Welcome to GridWeaver Energy Monitoring</p>
          </div>

          <div className="system-status">
            <span className="status-dot"></span>
            System Online
          </div>
        </header>

        {/* Dashboard Content */}
        <section className="dashboard-content">

          <div className="page-heading">
            <h1>Energy Overview</h1>
            <p>Monitor your microgrid performance in real time.</p>
          </div>

          {/* Energy Cards */}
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

          {/* Bottom Sections */}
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
      </main>
    </div>
  )
}

export default App
