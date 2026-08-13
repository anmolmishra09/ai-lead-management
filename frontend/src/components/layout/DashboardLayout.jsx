import { Link } from 'react-router-dom';

const DashboardLayout = ({ children }) => {
  return (
    <div className="dashboard-layout">
      <header className="app-header">
        <div className="header-content">
          <Link to="/" className="header-logo">
            AI Lead Management
          </Link>
          <nav className="header-nav">
            <Link to="/dashboard" className="nav-link">
              Dashboard
            </Link>
            <Link to="/leads" className="nav-link">
              Leads
            </Link>
            <Link to="/follow-ups" className="nav-link">
              Follow-Ups
            </Link>
            <Link to="/analytics" className="nav-link">
              Analytics
            </Link>
            <Link to="/settings" className="nav-link">
              Settings
            </Link>
          </nav>
          <div className="header-actions">
            <button className="btn btn-outline">Sign Out</button>
          </div>
        </div>
      </header>
      <div className="dashboard-content">
        <aside className="app-sidebar">
          <div className="sidebar-header">
            <h3>AI Lead Management</h3>
          </div>
          <nav className="sidebar-nav">
            <Link to="/dashboard" className="nav-link active">
              <span>�����</span> Dashboard
            </Link>
            <Link to="/leads" className="nav-link">
              <span>�����</span> Leads
            </Link>
            <Link to="/follow-ups" className="nav-link">
              <span>�����</span> Follow-Ups
            </Link>
            <Link to="/analytics" className="nav-link">
              <span>�����</span> Analytics
            </Link>
            <Link to="/settings" className="nav-link">
              <span>������</span> Settings
            </Link>
          </nav>
          <div className="sidebar-footer">
            <p className="sidebar-version">v1.0.0</p>
          </div>
        </aside>
        <main className="dashboard-main">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;