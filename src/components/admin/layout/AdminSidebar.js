import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { getMessages } from '../../../services/api';
import '../../../styles/admin.css';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [{ label: 'Dashboard', to: '/admin/dashboard', icon: 'pi pi-th-large' }],
  },
  {
    label: 'Portfolio Content',
    items: [
      { label: 'Profile', to: '/admin/profile', icon: 'pi pi-user' },
      { label: 'Projects', to: '/admin/projects', icon: 'pi pi-briefcase' },
      { label: 'Skills', to: '/admin/skills', icon: 'pi pi-bolt' },
      { label: 'Experience', to: '/admin/experience', icon: 'pi pi-building' },
      { label: 'Education', to: '/admin/education', icon: 'pi pi-book' },
      { label: 'Services', to: '/admin/services', icon: 'pi pi-server' },
      { label: 'Resume', to: '/admin/resume', icon: 'pi pi-file-pdf' },
    ],
  },
  {
    label: 'Engage & Config',
    items: [
      { label: 'Messages', to: '/admin/messages', icon: 'pi pi-inbox', badge: true },
      { label: 'Social Links', to: '/admin/social', icon: 'pi pi-share-alt' },
      { label: 'Settings', to: '/admin/settings', icon: 'pi pi-cog' },
    ],
  },
];

const AdminSidebar = ({ collapsed, onToggle, mobileOpen }) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    getMessages({ status: 'New' })
      .then((r) => setUnreadCount(r.data.unread || 0))
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <aside className={`admin-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="admin-sidebar-header">
        <div className="admin-logo-wrap">
          <div className="admin-logo-badge">YD</div>
          {!collapsed && <span className="admin-logo-text">Portfolio CMS</span>}
        </div>
        <button
          onClick={onToggle}
          className="admin-collapse-btn"
          aria-label="Toggle sidebar"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <i className={`pi ${collapsed ? 'pi-angle-right' : 'pi-angle-left'}`} />
        </button>
      </div>

      <nav className="admin-sidebar-nav">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="admin-nav-section">
            <div className="admin-nav-label">{group.label}</div>
            {group.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
                title={collapsed ? item.label : ''}
              >
                <i className={`nav-icon ${item.icon}`} />
                <span className="admin-nav-text">{item.label}</span>
                {item.badge && unreadCount > 0 && !collapsed && (
                  <span
                    style={{
                      marginLeft: 'auto',
                      background: 'rgba(239, 68, 68, 0.16)',
                      color: '#f87171',
                      border: '1px solid rgba(239, 68, 68, 0.3)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '0.1rem 0.45rem',
                      borderRadius: '999px',
                    }}
                  >
                    {unreadCount}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="admin-sidebar-footer">
        {!collapsed && (
          <div className="admin-user-pill">
            <div className="admin-avatar" style={{ width: 30, height: 30, fontSize: '0.72rem' }}>
              {(user?.name || 'YD').slice(0, 2).toUpperCase()}
            </div>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: 'var(--adm-text)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {user?.name || 'Yash Darji'}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--adm-text-muted)' }}>Administrator</div>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="admin-nav-item"
          style={{
            width: '100%',
            background: 'none',
            border: '1px solid transparent',
            cursor: 'pointer',
            color: '#f87171',
            justifyContent: collapsed ? 'center' : 'flex-start',
          }}
          title={collapsed ? 'Logout' : ''}
        >
          <i className="nav-icon pi pi-sign-out" style={{ color: '#f87171' }} />
          <span className="admin-nav-text">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
