import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { FaBars, FaExternalLinkAlt, FaSun, FaMoon } from 'react-icons/fa';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';
import AdminSidebar from './AdminSidebar';
import '../../../styles/admin.css';

const AdminLayout = ({ children, title }) => {
  const { isAuthenticated, loading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-dark)',
        }}
      >
        <div className="spinner" />
      </div>
    );
  }

  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;

  return (
    <div className="admin-root" data-theme={theme}>
      <AdminSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((p) => !p)}
        mobileOpen={mobileOpen}
      />
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.55)',
            backdropFilter: 'blur(3px)',
            zIndex: 199,
          }}
        />
      )}
      <main className={`admin-main ${collapsed ? 'collapsed' : ''}`}>
        <header className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <button
              className="hide-desktop adm-icon-btn"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle mobile sidebar"
            >
              <FaBars />
            </button>
            <h1 className="admin-topbar-title">
              <span className="admin-topbar-crumb hide-mobile">CMS /</span>
              <span>{title}</span>
            </h1>
          </div>

          <div className="admin-topbar-right">
            <button
              onClick={toggleTheme}
              className="adm-topbar-pill"
              title="Toggle Light / Dark theme"
            >
              {theme === 'dark' ? (
                <>
                  <FaSun style={{ color: '#fbbf24' }} /> <span className="hide-mobile">Light</span>
                </>
              ) : (
                <>
                  <FaMoon style={{ color: '#6366f1' }} /> <span className="hide-mobile">Dark</span>
                </>
              )}
            </button>

            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="adm-topbar-pill"
            >
              <FaExternalLinkAlt style={{ fontSize: '0.75rem' }} />
              <span className="hide-mobile">Live Site</span>
            </a>

            <div className="admin-avatar">YD</div>
          </div>
        </header>
        <div className="admin-content">{children}</div>
      </main>
    </div>
  );
};

export default AdminLayout;
