import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../layout/AdminLayout';
import { getDashboardStats } from '../../../services/api';

const StatCard = ({ label, value, icon, color, to }) => (
  <Link to={to} className="admin-stat-card">
    <div className="admin-stat-top">
      <span className="admin-stat-label">{label}</span>
      <div className="admin-stat-icon" style={{ background: `${color}18`, color }}>
        <i className={icon} />
      </div>
    </div>
    <div className="admin-stat-value">{value}</div>
  </Link>
);

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then((r) => {
        setData(r.data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const stats = data?.stats;

  return (
    <AdminLayout title="Dashboard">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.75rem',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>
            Welcome back, <span className="text-gradient">Yash</span>
          </h2>
          <p style={{ color: 'var(--adm-text-secondary)', fontSize: '0.9rem' }}>
            Overview of your portfolio content, projects, and visitor inquiries.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <Link to="/admin/projects" className="btn btn-primary btn-sm">
            <i className="pi pi-plus" /> Manage Projects
          </Link>
          <Link to="/admin/profile" className="btn btn-outline btn-sm">
            <i className="pi pi-user-edit" /> Edit Profile
          </Link>
          <Link to="/admin/messages" className="btn btn-ghost btn-sm">
            <i className="pi pi-inbox" /> Inbox
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="spinner" />
      ) : (
        <>
          <div className="admin-stat-grid">
            <StatCard
              label="Total Projects"
              value={stats?.totalProjects ?? 0}
              icon="pi pi-briefcase"
              color="#6366f1"
              to="/admin/projects"
            />
            <StatCard
              label="Featured Projects"
              value={stats?.featuredProjects ?? 0}
              icon="pi pi-star-fill"
              color="#f59e0b"
              to="/admin/projects"
            />
            <StatCard
              label="Tech Skills"
              value={stats?.totalSkills ?? 0}
              icon="pi pi-bolt"
              color="#22d3ee"
              to="/admin/skills"
            />
            <StatCard
              label="Unread Messages"
              value={stats?.unreadMessages ?? 0}
              icon="pi pi-envelope"
              color="#ef4444"
              to="/admin/messages"
            />
            <StatCard
              label="Experience"
              value={stats?.totalExperience ?? 0}
              icon="pi pi-building"
              color="#10b981"
              to="/admin/experience"
            />
            <StatCard
              label="Education"
              value={stats?.totalEducation ?? 0}
              icon="pi pi-book"
              color="#a855f7"
              to="/admin/education"
            />
            <StatCard
              label="Services"
              value={stats?.totalServices ?? 0}
              icon="pi pi-server"
              color="#0ea5e9"
              to="/admin/services"
            />
            <StatCard
              label="Total Messages"
              value={stats?.totalMessages ?? 0}
              icon="pi pi-comments"
              color="#94a3b8"
              to="/admin/messages"
            />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1.25rem',
              marginTop: '1.75rem',
            }}
          >
            {/* Recent Messages */}
            <div className="admin-card">
              <div className="admin-card-header">
                <h3 className="admin-card-title">Recent Messages</h3>
                <Link
                  to="/admin/messages"
                  style={{ fontSize: '0.82rem', color: 'var(--adm-primary-light)', fontWeight: 600 }}
                >
                  View all →
                </Link>
              </div>
              <div className="admin-card-body" style={{ padding: 0 }}>
                {!data?.recentMessages?.length ? (
                  <p style={{ padding: '1.75rem', textAlign: 'center', color: 'var(--adm-text-muted)' }}>
                    No messages yet
                  </p>
                ) : (
                  data.recentMessages.map((msg) => (
                    <div
                      key={msg._id}
                      style={{
                        padding: '0.95rem 1.35rem',
                        borderBottom: '1px solid var(--adm-border)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '1rem',
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{msg.name}</div>
                        <div
                          style={{
                            color: 'var(--adm-text-muted)',
                            fontSize: '0.8rem',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {msg.subject}
                        </div>
                      </div>
                      <span
                        className={`msg-status-${msg.status}`}
                        style={{
                          padding: '0.16rem 0.6rem',
                          borderRadius: '999px',
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          flexShrink: 0,
                        }}
                      >
                        {msg.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Recent Projects */}
            <div className="admin-card">
              <div className="admin-card-header">
                <h3 className="admin-card-title">Recent Projects</h3>
                <Link
                  to="/admin/projects"
                  style={{ fontSize: '0.82rem', color: 'var(--adm-primary-light)', fontWeight: 600 }}
                >
                  View all →
                </Link>
              </div>
              <div className="admin-card-body" style={{ padding: 0 }}>
                {!data?.recentProjects?.length ? (
                  <p style={{ padding: '1.75rem', textAlign: 'center', color: 'var(--adm-text-muted)' }}>
                    No projects yet
                  </p>
                ) : (
                  data.recentProjects.map((proj) => (
                    <div
                      key={proj._id}
                      style={{
                        padding: '0.95rem 1.35rem',
                        borderBottom: '1px solid var(--adm-border)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '1rem',
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{proj.title}</div>
                        <div style={{ color: 'var(--adm-text-muted)', fontSize: '0.8rem' }}>
                          {proj.category}
                        </div>
                      </div>
                      {proj.featured && (
                        <span
                          style={{
                            background: 'rgba(245, 158, 11, 0.14)',
                            color: '#f59e0b',
                            border: '1px solid rgba(245, 158, 11, 0.28)',
                            padding: '0.16rem 0.6rem',
                            borderRadius: '999px',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            flexShrink: 0,
                          }}
                        >
                          Featured
                        </span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
};

export default AdminDashboard;
