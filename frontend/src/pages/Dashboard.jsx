
import { Link, useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="modern-dashboard">

      {/* Sidebar */}
      <aside className="modern-sidebar">
        <div className="brand-logo">
          <span className="brand-icon">J</span>
          <span>JobConnect</span>
        </div>

        <p className="menu-heading">MENU</p>

        <nav className="sidebar-menu">
          <Link to="/dashboard" className="menu-item active">
            <span>▦</span> Dashboard
          </Link>

          <Link to="/" className="menu-item">
            <span>⌕</span> Find Jobs
          </Link>

          <Link to="/dashboard" className="menu-item">
            <span>▤</span> My Applications
          </Link>

          <Link to="/dashboard" className="menu-item">
            <span>♡</span> Saved Jobs
          </Link>

          <Link to="/dashboard" className="menu-item">
            <span>♙</span> My Profile
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span>💡</span>
            <h4>Need help?</h4>
            <p>We're here to support your career journey.</p>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="modern-main">

        <header className="modern-topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Manage your career and applications</p>
          </div>

          <div className="topbar-user">
            <div className="notification-icon">♧</div>
            <div className="user-avatar">
              {(user.name || 'S').charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user.name || 'Student'}</strong>
              <p>Student Account</p>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <p className="welcome-small">YOUR CAREER STARTS HERE</p>
            <h1>Welcome back, {user.name || 'Student'}! 👋</h1>
            <p>Discover opportunities and take the next step in your career.</p>
            <Link to="/" className="welcome-button">
              Explore Jobs →
            </Link>
          </div>
          <div className="welcome-art">💼</div>
        </section>

        {/* Statistics */}
        <section className="modern-stats">
          <div className="modern-stat-card">
            <div className="stat-icon blue">▤</div>
            <p>Total Applications</p>
            <h2>12</h2>
            <span>Jobs applied for</span>
          </div>

          <div className="modern-stat-card">
            <div className="stat-icon orange">◷</div>
            <p>Pending</p>
            <h2>5</h2>
            <span>Awaiting response</span>
          </div>

          <div className="modern-stat-card">
            <div className="stat-icon green">✓</div>
            <p>Shortlisted</p>
            <h2>3</h2>
            <span>Good progress!</span>
          </div>

          <div className="modern-stat-card">
            <div className="stat-icon purple">☆</div>
            <p>Interviews</p>
            <h2>2</h2>
            <span>Interview invitations</span>
          </div>
        </section>

        {/* Main Dashboard Sections */}
        <section className="modern-content-grid">

          <div className="modern-panel">
            <div className="panel-heading">
              <div>
                <h2>Recommended Jobs</h2>
                <p>Explore opportunities for your career</p>
              </div>
              <Link to="/" className="view-all">View all →</Link>
            </div>

            <div className="recommended-job">
              <div className="company-logo google">G</div>
              <div className="job-info">
                <h3>Frontend Developer Intern</h3>
                <p>Google · Gurgaon</p>
                <div className="job-tags">
                  <span>Internship</span>
                  <span>On-site</span>
                </div>
              </div>
              <span className="job-bookmark">♡</span>
            </div>

            <div className="recommended-job">
              <div className="company-logo microsoft">M</div>
              <div className="job-info">
                <h3>React Developer</h3>
                <p>Microsoft · Remote</p>
                <div className="job-tags">
                  <span>Full-time</span>
                  <span>Remote</span>
                </div>
              </div>
              <span className="job-bookmark">♡</span>
            </div>

            <div className="recommended-job">
              <div className="company-logo amazon">a</div>
              <div className="job-info">
                <h3>Software Engineer Intern</h3>
                <p>Amazon · Noida</p>
                <div className="job-tags">
                  <span>Internship</span>
                  <span>Hybrid</span>
                </div>
              </div>
              <span className="job-bookmark">♡</span>
            </div>
          </div>

          <div className="modern-panel profile-panel">
            <div className="panel-heading">
              <div>
                <h2>My Profile</h2>
                <p>Your professional identity</p>
              </div>
              <span className="profile-symbol">♙</span>
            </div>

            <div className="large-avatar">
              {(user.name || 'S').charAt(0).toUpperCase()}
            </div>

            <h3>{user.name || 'Student'}</h3>
            <p className="profile-role">Computer Science Student</p>

            <div className="profile-progress-heading">
              <span>Profile completion</span>
              <strong>70%</strong>
            </div>

            <div className="modern-progress">
              <div></div>
            </div>

            <p className="profile-tip">
              Complete your profile to improve your chances of getting hired.
            </p>

            <button
              className="profile-edit-button"
              onClick={() => navigate('/dashboard')}
            >
              Complete Profile →
            </button>
          </div>

        </section>

        {/* Recent Applications */}
        <section className="modern-panel recent-panel">
          <div className="panel-heading">
            <div>
              <h2>Recent Applications</h2>
              <p>Track the progress of your applications</p>
            </div>
            <Link to="/dashboard" className="view-all">View all →</Link>
          </div>

          <div className="application-table">
            <div className="application-row application-header">
              <span>JOB TITLE</span>
              <span>COMPANY</span>
              <span>STATUS</span>
            </div>

            <div className="application-row">
              <strong>Frontend Developer Intern</strong>
              <span>Google</span>
              <span className="application-status pending-status">Pending</span>
            </div>

            <div className="application-row">
              <strong>React Developer Intern</strong>
              <span>Microsoft</span>
              <span className="application-status selected-status">Shortlisted</span>
            </div>

            <div className="application-row">
              <strong>Software Engineer Intern</strong>
              <span>Accenture</span>
              <span className="application-status rejected-status">Rejected</span>
            </div>
          </div>
        </section>

        <footer className="modern-footer">
          © 2026 JobConnect. Built for your career journey.
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
