import React, { useEffect, useState } from 'react';
import AdminLayout from '../layout/AdminLayout';
import { getExperience, createExperience, updateExperience, deleteExperience } from '../../../services/api';
import toast, { Toaster } from 'react-hot-toast';

const EMPTY = {
  company: '',
  position: '',
  location: '',
  startDate: '',
  endDate: '',
  isCurrent: false,
  description: '',
  technologies: '',
};

const AdminExperience = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const load = () =>
    getExperience()
      .then((r) => {
        setItems(r.data.data || []);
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
    setForm({
      ...item,
      technologies: (item.technologies || []).join(', '),
      startDate: item.startDate?.split('T')[0] || '',
      endDate: item.endDate?.split('T')[0] || '',
    });
    setEditId(item._id);
    setShowDialog(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = {
        ...form,
        technologies: form.technologies
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      };
      if (editId) await updateExperience(editId, data);
      else await createExperience(data);
      toast.success(editId ? 'Updated!' : 'Added!');
      setShowDialog(false);
      load();
    } catch {
      toast.error('Failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout title="Experience">
      <Toaster position="top-right" />
      <div className="admin-card">
        <div className="admin-card-header">
          <h3 className="admin-card-title">Work Experience ({items.length})</h3>
          <button className="btn btn-primary btn-sm" onClick={openAdd}>
            <i className="pi pi-plus" /> Add Experience
          </button>
        </div>
        <div style={{ padding: 0 }}>
          {loading ? (
            <div className="spinner" />
          ) : (
            items.map((item) => (
              <div key={item._id} style={{ padding: '1.2rem 1.4rem', borderBottom: '1px solid var(--adm-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem' }}>{item.position}</div>
                    <div style={{ color: 'var(--adm-primary-light)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.2rem' }}>
                      <i className="pi pi-building" style={{ marginRight: '0.4rem' }} />
                      {item.company}
                    </div>
                    {item.location && (
                      <div style={{ color: 'var(--adm-text-muted)', fontSize: '0.82rem' }}>
                        <i className="pi pi-map-marker" style={{ marginRight: '0.35rem' }} />
                        {item.location}
                      </div>
                    )}
                    <div style={{ color: 'var(--adm-text-muted)', fontSize: '0.82rem', marginTop: '0.25rem' }}>
                      {item.startDate
                        ? new Date(item.startDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
                        : ''}{' '}
                      —{' '}
                      {item.isCurrent
                        ? 'Present'
                        : item.endDate
                        ? new Date(item.endDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
                        : ''}
                      {item.isCurrent && (
                        <span
                          style={{
                            marginLeft: '0.5rem',
                            background: 'rgba(16, 185, 129, 0.14)',
                            color: '#10b981',
                            padding: '0.12rem 0.55rem',
                            borderRadius: '999px',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                          }}
                        >
                          Current
                        </span>
                      )}
                    </div>
                    {item.technologies?.length > 0 && (
                      <div style={{ marginTop: '0.55rem', display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                        {item.technologies.map((t, i) => (
                          <span key={i} className="tech-badge">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    <button className="adm-icon-btn" title="Edit" onClick={() => openEdit(item)}>
                      <i className="pi pi-pencil" />
                    </button>
                    <button
                      className="adm-icon-btn danger"
                      title="Delete"
                      onClick={() => setDeleteConfirm(item._id)}
                    >
                      <i className="pi pi-trash" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showDialog && (
        <div className="adm-modal-backdrop">
          <div className="adm-modal-box" style={{ maxWidth: 560 }}>
            <div className="adm-modal-header">
              <h3>{editId ? 'Edit Experience' : 'Add Experience'}</h3>
              <button className="adm-icon-btn" onClick={() => setShowDialog(false)}>
                <i className="pi pi-times" />
              </button>
            </div>
            <form onSubmit={handleSave} style={{ padding: '1.4rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
                <div className="adm-field" style={{ gridColumn: '1/-1' }}>
                  <label>Position *</label>
                  <input
                    className="adm-input"
                    value={form.position}
                    onChange={(e) => setForm((p) => ({ ...p, position: e.target.value }))}
                    required
                  />
                </div>
                <div className="adm-field">
                  <label>Company *</label>
                  <input
                    className="adm-input"
                    value={form.company}
                    onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                    required
                  />
                </div>
                <div className="adm-field">
                  <label>Location</label>
                  <input
                    className="adm-input"
                    value={form.location}
                    onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                  />
                </div>
                <div className="adm-field">
                  <label>Start Date *</label>
                  <input
                    type="date"
                    className="adm-input"
                    value={form.startDate}
                    onChange={(e) => setForm((p) => ({ ...p, startDate: e.target.value }))}
                    required
                  />
                </div>
                <div className="adm-field">
                  <label>End Date</label>
                  <input
                    type="date"
                    className="adm-input"
                    value={form.endDate}
                    onChange={(e) => setForm((p) => ({ ...p, endDate: e.target.value }))}
                    disabled={form.isCurrent}
                  />
                </div>
                <div className="adm-field" style={{ gridColumn: '1/-1' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={form.isCurrent}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          isCurrent: e.target.checked,
                          endDate: e.target.checked ? '' : p.endDate,
                        }))
                      }
                    />
                    Currently working here
                  </label>
                </div>
                <div className="adm-field" style={{ gridColumn: '1/-1' }}>
                  <label>Description</label>
                  <textarea
                    className="adm-input adm-textarea"
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  />
                </div>
                <div className="adm-field" style={{ gridColumn: '1/-1' }}>
                  <label>Technologies (comma-separated)</label>
                  <input
                    className="adm-input"
                    value={form.technologies}
                    onChange={(e) => setForm((p) => ({ ...p, technologies: e.target.value }))}
                    placeholder="React, Node.js, ..."
                  />
                </div>
              </div>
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

      {deleteConfirm && (
        <div className="adm-modal-backdrop">
          <div className="adm-modal-box" style={{ maxWidth: 360, padding: '1.75rem', textAlign: 'center' }}>
            <i className="pi pi-exclamation-triangle" style={{ fontSize: '2.2rem', color: '#f87171', marginBottom: '0.75rem' }} />
            <h3>Delete Experience?</h3>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginTop: '1.4rem' }}>
              <button className="btn btn-outline btn-sm" onClick={() => setDeleteConfirm(null)}>
                Cancel
              </button>
              <button
                className="btn btn-sm"
                style={{ background: '#ef4444', color: '#fff', border: 'none' }}
                onClick={async () => {
                  await deleteExperience(deleteConfirm);
                  setDeleteConfirm(null);
                  toast.success('Deleted!');
                  load();
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminExperience;
