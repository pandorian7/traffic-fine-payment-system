import { Search, Bell, LogOut } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './Header.css';

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/fines': 'Fine Management',
  '/payments': 'Payment Records',
  '/categories': 'Fine Categories',
  '/districts': 'District Overview',
};

export default function Header() {
  const location = useLocation();
  const { userEmail, userRole, logout } = useAuth();
  const title = pageTitles[location.pathname] || 'Dashboard';
  
  const initials = userEmail ? userEmail.substring(0, 2).toUpperCase() : 'AD';

  return (
    <header className="header">
      <div className="header__left">
        <h1 className="header__title">{title}</h1>
        <span className="header__breadcrumb">
          Admin &nbsp;/&nbsp; {title}
        </span>
      </div>

      <div className="header__right">
        {/* Search */}
        <div className="header__search">
          <Search size={15} className="header__search-icon" />
          <input
            type="text"
            className="header__search-input"
            placeholder="Search fines, payments..."
            id="global-search"
          />
        </div>

        {/* Notifications */}
        <button className="header__icon-btn" id="notifications-btn" aria-label="Notifications">
          <Bell size={18} />
          <span className="header__notification-badge" />
        </button>

        <div className="header__divider" />

        {/* User Profile */}
        <div className="header__user" id="user-profile">
          <div className="header__avatar">{initials}</div>
          <div className="header__user-info">
            <span className="header__user-name">{userEmail || 'Admin'}</span>
            <span className="header__user-role">{userRole || 'Administrator'}</span>
          </div>
        </div>

        <button 
          className="header__icon-btn" 
          onClick={() => logout()}
          title="Logout"
          style={{ marginLeft: 'var(--space-2)' }}
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
