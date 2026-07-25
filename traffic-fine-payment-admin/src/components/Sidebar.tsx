import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  CreditCard,
  Tags,
  MapPin,
  PanelLeftClose,
  PanelLeftOpen,
  Shield,
  UserPlus,
} from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { section: 'Overview' },
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { section: 'Management' },
  { label: 'Officers', path: '/officers/new', icon: UserPlus },
  { label: 'Fines', path: '/fines', icon: FileText },
  { label: 'Payments', path: '/payments', icon: CreditCard },
  { section: 'Configuration' },
  { label: 'Categories', path: '/categories', icon: Tags },
  { label: 'Districts', path: '/districts', icon: MapPin },
] as const;

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
      {/* Logo */}
      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">
          <Shield size={20} />
        </div>
        <div className="sidebar__logo-text">
          <span className="sidebar__logo-title">TrafficSL</span>
          <span className="sidebar__logo-subtitle">Admin Portal</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar__nav">
        {navItems.map((item, idx) => {
          if ('section' in item && !('label' in item)) {
            return (
              <div key={idx} className="sidebar__section-label">
                {item.section}
              </div>
            );
          }

          if ('path' in item && 'icon' in item && 'label' in item) {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
                }
              >
                <span className="sidebar__link-icon">
                  <Icon size={18} />
                </span>
                <span className="sidebar__link-label">{item.label}</span>
              </NavLink>
            );
          }

          return null;
        })}
      </nav>

      {/* Toggle */}
      <div className="sidebar__footer">
        <button className="sidebar__toggle" onClick={onToggle}>
          {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          <span>Collapse</span>
        </button>
      </div>
    </aside>
  );
}
