import React, { useEffect, useState } from 'react';
import AdminLayout from '../layout/AdminLayout';
import { getSettings, updateSettings } from '../../../services/api';
import toast, { Toaster } from 'react-hot-toast';

const AdminSettings = () => {
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState('general');

  useEffect(() => {
    getSettings()
      .then((r) => {
        setSettings(r.data.data || {});
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleChange = (e) => setSettings((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateSettings(settings);
      toast.success('Settings saved!');
    } catch {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const TABS = [
    { id: 'general', label: 'General', icon: 'pi pi-cog' },
    { id: 'contact', label: 'Contact', icon: 'pi pi-envelope' },
    { id: 'appearance', label: 'Appearance', icon: 'pi pi-palette' },
  ];

  if (loading) {
    return (
      <AdminLayout title="Settings">
        <div className="spinner" />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Settings">
      <Toaster position="top-right" />
      <div className="admin-card">
        <div className="admin-card-header">
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`btn btn-sm ${tab === t.id ? 'btn-primary' : 'btn-ghost'}`}
              >
                <i className={t.icon} /> {t.label}
              </button>
            ))}
          </div>
          <button className="btn btn-primary btn-sm" onClick={handleSave} disabled={saving}>
            <i className="pi pi-save" /> {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>

        <div className="admin-card-body">
          {tab === 'general' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0 1.25rem' }}>
              <div className="adm-field" style={{ gridColumn: '1/-1' }}>
                <label>Site Title</label>
                <input className="adm-input" name="siteTitle" value={settings.siteTitle || ''} onChange={handleChange} />
              </div>
              <div className="adm-field" style={{ gridColumn: '1/-1' }}>
                <label>Site Description (SEO)</label>
                <textarea
                  className="adm-input adm-textarea"
                  name="description"
                  value={settings.description || ''}
                  onChange={handleChange}
                />
              </div>
              <div className="adm-field">
                <label>Portfolio Status</label>
                <select
                  className="adm-input"
                  name="isUnderMaintenance"
                  value={String(Boolean(settings.isUnderMaintenance))}
                  onChange={(e) => setSettings((p) => ({ ...p, isUnderMaintenance: e.target.value === 'true' }))}
                >
                  <option value="false">Live &amp; Accessible</option>
                  <option value="true">Maintenance Mode</option>
                </select>
              </div>
            </div>
          )}

          {tab === 'contact' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0 1.25rem' }}>
              <div className="adm-field">
                <label>Contact Email</label>
                <input
                  className="adm-input"
                  type="email"
                  name="contactEmail"
                  value={settings.contactEmail || ''}
                  onChange={handleChange}
                />
              </div>
              <div className="adm-field">
                <label>Phone</label>
                <input className="adm-input" name="phone" value={settings.phone || ''} onChange={handleChange} />
              </div>
              <div className="adm-field" style={{ gridColumn: '1/-1' }}>
                <label>Location</label>
                <input className="adm-input" name="location" value={settings.location || ''} onChange={handleChange} />
              </div>
            </div>
          )}

          {tab === 'appearance' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0 1.25rem' }}>
              <div className="adm-field">
                <label>Default Theme Mode</label>
                <select
                  className="adm-input"
                  name="themeMode"
                  value={settings.themeMode || 'dark'}
                  onChange={handleChange}
                >
                  <option value="dark">Dark Mode</option>
                  <option value="light">Light Mode</option>
                </select>
              </div>
              <div className="adm-field">
                <label>Accent Color</label>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <input
                    type="color"
                    name="accentColor"
                    value={settings.accentColor || '#6366f1'}
                    onChange={handleChange}
                    style={{ width: 46, height: 38, cursor: 'pointer', borderRadius: 8, border: '1px solid var(--adm-border)' }}
                  />
                  <input
                    className="adm-input"
                    name="accentColor"
                    value={settings.accentColor || '#6366f1'}
                    onChange={handleChange}
                    style={{ flex: 1 }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
