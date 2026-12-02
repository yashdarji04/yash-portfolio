import React, { useEffect, useState } from 'react';
import AdminLayout from '../layout/AdminLayout';
import { getSocialLinks, createSocialLink, updateSocialLink, deleteSocialLink } from '../../../services/api';
import { getSocialIcon } from '../../public/MotionPrimitives';
import toast, { Toaster } from 'react-hot-toast';

const PLATFORMS = ['GitHub', 'LinkedIn', 'Twitter', 'Instagram', 'Facebook', 'YouTube', 'LeetCode', 'Other'];
const EMPTY = { platform: 'GitHub', url: '', icon: '', isActive: true };

const AdminSocial = () => {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () =>
    getSocialLinks()
      .then((r) => {
        setLinks(r.data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setForm(EMPTY);
    setEditId(null);
    setShowDialog(true);
  };
  const openEdit = (item) => {
    setForm(item);
    setEditId(item._id);
    setShowDialog(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) await updateSocialLink(editId, form);
      else await createSocialLink(form);
      toast.success(editId ? 'Updated!' : 'Added!');
      setShowDialog(false);
      load();
    } catch {
      toast.error('Failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteSocialLink(id);
      toast.success('Deleted!');
      load();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <AdminLayout title="Social Links">
      <Toaster position="top-right" />
      <div className="admin-card">
        <div className="admin-card-header">
          <h3 className="admin-card-title">Social Links ({links.length})</h3>
          <button className="btn btn-primary btn-sm" onClick={openAdd}>
            <i className="pi pi-plus" /> Add Link
          </button>
        </div>
        <div style={{ padding: 0 }}>
          {loading ? (
            <div className="spinner" />
          ) : (
            links.map((link) => (
              <div
                key={link._id}
                style={{
                  padding: '1rem 1.4rem',
                  borderBottom: '1px solid var(--adm-border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 9,
                      background: 'var(--adm-bg-muted)',
                      border: '1px solid var(--adm-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.05rem',
                      color: 'var(--adm-text)',
                      flexShrink: 0,
                    }}
                  >
                    {getSocialIcon(link.platform)}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600 }}>{link.platform}</div>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        fontSize: '0.82rem',
                        color: 'var(--adm-primary-light)',
                        wordBreak: 'break-all',
                      }}
                    >
                      {link.url}
                    </a>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: link.isActive ? '#10b981' : '#f87171',
                      marginRight: '0.35rem',
                    }}
                  >
                    {link.isActive ? 'Active' : 'Hidden'}
                  </span>
                  <button className="adm-icon-btn" title="Edit" onClick={() => openEdit(link)}>
                    <i className="pi pi-pencil" />
                  </button>
                  <button
                    className="adm-icon-btn danger"
                    title="Delete"
                    onClick={() => handleDelete(link._id)}
                  >
                    <i className="pi pi-trash" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showDialog && (
        <div className="adm-modal-backdrop">
          <div className="adm-modal-box" style={{ maxWidth: 440 }}>
            <div className="adm-modal-header">
              <h3>{editId ? 'Edit Link' : 'Add Social Link'}</h3>
              <button className="adm-icon-btn" onClick={() => setShowDialog(false)}>
                <i className="pi pi-times" />
              </button>
            </div>
            <form onSubmit={handleSave} style={{ padding: '1.4rem' }}>
              <div className="adm-field">
                <label>Platform</label>
                <select
                  className="adm-input"
                  value={form.platform}
                  onChange={(e) => setForm((p) => ({ ...p, platform: e.target.value }))}
                >
                  {PLATFORMS.map((pl) => (
                    <option key={pl}>{pl}</option>
                  ))}
                </select>
              </div>
              <div className="adm-field">
                <label>URL *</label>
                <input
                  className="adm-input"
                  type="url"
                  value={form.url}
                  onChange={(e) => setForm((p) => ({ ...p, url: e.target.value }))}
                  required
                  placeholder="https://..."
                />
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginBottom: '1.25rem', fontSize: '0.88rem' }}>
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
                />
                Active (visible on portfolio)
              </label>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowDialog(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
                  {saving ? 'Saving...' : editId ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminSocial;
