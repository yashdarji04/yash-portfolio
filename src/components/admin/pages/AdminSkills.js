import React, { useEffect, useState } from 'react';
import AdminLayout from '../layout/AdminLayout';
import { getSkills, createSkill, updateSkill, deleteSkill } from '../../../services/api';
import toast, { Toaster } from 'react-hot-toast';

const CATEGORIES = [
  'AI & Machine Learning',
  'AI/ML Libraries',
  'Frontend',
  'Backend',
  'Database',
  'Programming Languages',
  'Tools',
  'Other',
];
const EMPTY = { name: '', category: 'AI & Machine Learning', level: 85, icon: '', isActive: true };

const AdminSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [catFilter, setCatFilter] = useState('All');

  const load = () =>
    getSkills()
      .then((r) => {
        setSkills(r.data.data || []);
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
  const openEdit = (s) => {
    setForm(s);
    setEditId(s._id);
    setShowDialog(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) await updateSkill(editId, form);
      else await createSkill(form);
      toast.success(editId ? 'Skill updated!' : 'Skill added!');
      setShowDialog(false);
      load();
    } catch {
      toast.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteSkill(id);
      toast.success('Skill deleted!');
      setDeleteConfirm(null);
      load();
    } catch {
      toast.error('Delete failed');
    }
  };

  const filtered = catFilter === 'All' ? skills : skills.filter((s) => s.category === catFilter);

  return (
    <AdminLayout title="Skills">
      <Toaster position="top-right" />
      <div className="admin-card">
        <div className="admin-card-header">
          <h3 className="admin-card-title">All Skills ({skills.length})</h3>
          <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
            <select
              className="adm-input"
              style={{ padding: '0.42rem 0.75rem', fontSize: '0.84rem', width: 'auto' }}
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
            >
              <option>All</option>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <button className="btn btn-primary btn-sm" onClick={openAdd}>
              <i className="pi pi-plus" /> Add Skill
            </button>
          </div>
        </div>
        <div className="admin-card-body" style={{ padding: 0, overflowX: 'auto' }}>
          {loading ? (
            <div className="spinner" />
          ) : (
            <table className="adm-table">
              <thead>
                <tr>
                  {['Skill', 'Category', 'Level', 'Status', 'Actions'].map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s._id}>
                    <td style={{ fontWeight: 600 }}>{s.name}</td>
                    <td>
                      <span className="tech-badge">{s.category}</span>
                    </td>
                    <td style={{ width: 210 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div
                          style={{
                            flex: 1,
                            height: 6,
                            background: 'var(--adm-bg-muted)',
                            borderRadius: 999,
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              height: '100%',
                              width: `${s.level}%`,
                              background: 'var(--gradient-accent)',
                              borderRadius: 999,
                            }}
                          />
                        </div>
                        <span
                          style={{
                            fontSize: '0.8rem',
                            color: 'var(--adm-primary-light)',
                            fontWeight: 600,
                            fontFamily: 'var(--font-mono)',
                            minWidth: 34,
                          }}
                        >
                          {s.level}%
                        </span>
                      </div>
                    </td>
                    <td>
                      <span
                        style={{
                          color: s.isActive ? '#10b981' : '#f87171',
                          fontWeight: 600,
                          fontSize: '0.82rem',
                        }}
                      >
                        {s.isActive ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.45rem' }}>
                        <button className="adm-icon-btn" title="Edit" onClick={() => openEdit(s)}>
                          <i className="pi pi-pencil" />
                        </button>
                        <button
                          className="adm-icon-btn danger"
                          title="Delete"
                          onClick={() => setDeleteConfirm(s._id)}
                        >
                          <i className="pi pi-trash" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showDialog && (
        <div className="adm-modal-backdrop">
          <div className="adm-modal-box" style={{ maxWidth: 450 }}>
            <div className="adm-modal-header">
              <h3>{editId ? 'Edit Skill' : 'Add Skill'}</h3>
              <button className="adm-icon-btn" onClick={() => setShowDialog(false)}>
                <i className="pi pi-times" />
              </button>
            </div>
            <form onSubmit={handleSave} style={{ padding: '1.4rem' }}>
              <div className="adm-field">
                <label>Skill Name *</label>
                <input
                  className="adm-input"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  required
                />
              </div>
              <div className="adm-field">
                <label>Category</label>
                <select
                  className="adm-input"
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="adm-field">
                <label>Level: {form.level}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={form.level}
                  onChange={(e) => setForm((p) => ({ ...p, level: Number(e.target.value) }))}
                  style={{ width: '100%', accentColor: 'var(--adm-primary)' }}
                />
              </div>
              <div className="adm-field">
                <label>Icon key (e.g. react, nodejs)</label>
                <input
                  className="adm-input"
                  value={form.icon}
                  onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
                  placeholder="react"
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

      {deleteConfirm && (
        <div className="adm-modal-backdrop">
          <div className="adm-modal-box" style={{ maxWidth: 360, padding: '1.75rem', textAlign: 'center' }}>
            <i className="pi pi-exclamation-triangle" style={{ fontSize: '2.2rem', color: '#f87171', marginBottom: '0.75rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>Delete Skill?</h3>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginTop: '1.4rem' }}>
              <button className="btn btn-outline btn-sm" onClick={() => setDeleteConfirm(null)}>
                Cancel
              </button>
              <button
                className="btn btn-sm"
                style={{ background: '#ef4444', color: '#fff', border: 'none' }}
                onClick={() => handleDelete(deleteConfirm)}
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

export default AdminSkills;
