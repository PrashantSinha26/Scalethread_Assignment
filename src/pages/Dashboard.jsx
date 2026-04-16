import './Dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <p>Welcome to the Admin Dashboard. Use the sidebar to navigate.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h4>Total Users</h4>
          <p className="stat-number">10</p>
        </div>
        <div className="stat-card">
          <h4>Active Sessions</h4>
          <p className="stat-number">3</p>
        </div>
        <div className="stat-card">
          <h4>New Signups</h4>
          <p className="stat-number">5</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
