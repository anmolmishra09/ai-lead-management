import { Link } from 'react-router-dom';

const Header = () => {
  return (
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
  );
};

export default Header;