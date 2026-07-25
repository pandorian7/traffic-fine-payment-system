import { useState } from 'react';
import { Search, Bell, LogOut } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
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
  const navigate = useNavigate();
  const { userEmail, userRole, logout } = useAuth();
  const [globalSearch, setGlobalSearch] = useState('');
  const title = pageTitles[location.pathname] || 'Dashboard';
  
  const initials = userEmail ? userEmail.substring(0, 2).toUpperCase() : 'AD';

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!globalSearch.trim()) return;

    if (location.pathname === '/payments') {
      navigate(`/payments?search=${encodeURIComponent(globalSearch.trim())}`);
    } else {
      navigate(`/fines?search=${encodeURIComponent(globalSearch.trim())}`);
    }
  };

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
        <form className="header__search" onSubmit={handleSearchSubmit}>
          <Search size={15} className="header__search-icon" />
          <input
            type="text"
            className="header__search-input"
            placeholder="Search fines, payments..."
            id="global-search"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
          />
        </form>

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
