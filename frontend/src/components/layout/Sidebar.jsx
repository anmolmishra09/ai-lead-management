import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="app-sidebar">
      <div className="sidebar-header">
        <h3>AI Lead Management</h3>
      </div>
      <nav className="sidebar-nav">
        <Link to="/dashboard" className="nav-link active">
          <span>����</span> Dashboard
        </Link>
        <Link to="/leads" className="nav-link">
          <span>����</span> Leads
        </Link>
        <Link to="/follow-ups" className="nav-link">
          <span>����</span> Follow-Ups
        </Link>
        <Link to="/analytics" className="nav-link">
          <span>����</span> Analytics
        </Link>
        <Link to="/settings" className="nav-link">
          <span>������</span> Settings
        </Link>
      </nav>
      <div className="sidebar-footer">
        <p className="sidebar-version">v1.0.0</p>
      </div>
    </aside>
  );
};

export default Sidebar;