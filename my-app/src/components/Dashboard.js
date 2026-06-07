export default function Dashboard({ userName, onLogout }) {
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <p className="dashboard-subtitle">IT Job Training Center</p>
          <h1>Welcome, {userName || 'Trainee'}!</h1>
        </div>
        <button className="logout-button" onClick={onLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Programs Enrolled</h3>
          <p>4</p>
        </div>
        <div className="dashboard-card">
          <h3>Next Batch Starts</h3>
          <p>June 10</p>
        </div>
        <div className="dashboard-card">
          <h3>Career Support</h3>
          <p>82%</p>
        </div>
        <div className="dashboard-card">
          <h3>Live Classes</h3>
          <p>5</p>
        </div>
      </div>

      <div className="dashboard-panel">
        <div>
          <h2>Training Overview</h2>
          <p>
            Access your IT training dashboard for batch updates, placement support, live sessions, and progress tracking.
          </p>
        </div>
        <ul className="dashboard-list">
          <li>
            <strong>Full Stack Development</strong>
            <span>Next project review on June 15</span>
          </li>
          <li>
            <strong>Cloud & DevOps</strong>
            <span>Mentor session tomorrow at 10:00 AM</span>
          </li>
          <li>
            <strong>Interview Prep</strong>
            <span>Resume workshop scheduled in 2 days</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
