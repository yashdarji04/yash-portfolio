import React, { useEffect, useState } from 'react';
import AdminLayout from '../layout/AdminLayout';
import { getEducation, createEducation, updateEducation, deleteEducation } from '../../../services/api';
import toast, { Toaster } from 'react-hot-toast';

const EMPTY = { degree: '', institute: '', startYear: '', endYear: '', description: '', grade: '' };

const AdminEducation = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const load = () =>
    getEducation()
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
    setForm(item);
    setEditId(item._id);
    setShowDialog(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) await updateEducation(editId, form);
      else await createEducation(form);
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
    <AdminLayout title="Education">
      <Toaster position="top-right" />
      <div className="admin-card">
        <div className="admin-card-header">
          <h3 className="admin-card-title">Education ({items.length})</h3>
          <button className="btn btn-primary btn-sm" onClick={openAdd}>
            <i className="pi pi-plus" /> Add Education
          </button>
        </div>
        <div style={{ padding: 0 }}>
          {loading ? (
            <div className="spinner" />
          ) : (
            items.map((item) => (
              <div
                key={item._id}
                style={{
                  padding: '1.2rem 1.4rem',
                  borderBottom: '1px solid var(--adm-border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '1rem',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>
                    <i className="pi pi-book" style={{ marginRight: '0.45rem', color: 'var(--adm-primary-light)' }} />
                    {item.degree}
                  </div>
                  <div style={{ color: 'var(--adm-primary-light)', fontWeight: 600, fontSize: '0.9rem', marginTop: '0.2rem' }}>
                    {item.institute}
                  </div>
                  <div style={{ color: 'var(--adm-text-muted)', fontSize: '0.82rem', marginTop: '0.2rem' }}>
                    {item.startYear} — {item.endYear}
                  </div>
                  {item.grade && (
                    <div style={{ marginTop: '0.4rem' }}>
                      <span className="tech-badge">{item.grade}</span>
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
            ))
          )}
        </div>
      </div>

      {showDialog && (
        <div className="adm-modal-backdrop">
          <div className="adm-modal-box" style={{ maxWidth: 500 }}>
            <div className="adm-modal-header">
              <h3>{editId ? 'Edit Education' : 'Add Education'}</h3>
              <button className="adm-icon-btn" onClick={() => setShowDialog(false)}>
                <i className="pi pi-times" />
              </button>
            </div>
            <form onSubmit={handleSave} style={{ padding: '1.4rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
                <div className="adm-field" style={{ gridColumn: '1/-1' }}>
                  <label>Degree/Qualification *</label>
                  <input
                    className="adm-input"
                    value={form.degree}
                    onChange={(e) => setForm((p) => ({ ...p, degree: e.target.value }))}
                    required
                  />
                </div>
                <div className="adm-field" style={{ gridColumn: '1/-1' }}>
                  <label>Institute/University *</label>
                  <input
                    className="adm-input"
                    value={form.institute}
                    onChange={(e) => setForm((p) => ({ ...p, institute: e.target.value }))}
                    required
                  />
                </div>
                <div className="adm-field">
                  <label>Start Year *</label>
                  <input
                    className="adm-input"
                    value={form.startYear}
                    onChange={(e) => setForm((p) => ({ ...p, startYear: e.target.value }))}
                    placeholder="2021"
                    required
                  />
                </div>
                <div className="adm-field">
                  <label>End Year</label>
                  <input
                    className="adm-input"
                    value={form.endYear}
                    onChange={(e) => setForm((p) => ({ ...p, endYear: e.target.value }))}
                    placeholder="2024 or Present"
                  />
                </div>
                <div className="adm-field">
                  <label>Grade/CGPA</label>
                  <input
                    className="adm-input"
                    value={form.grade}
                    onChange={(e) => setForm((p) => ({ ...p, grade: e.target.value }))}
                    placeholder="8.5 CGPA"
                  />
                </div>
                <div className="adm-field" style={{ gridColumn: '1/-1' }}>
                  <label>Description</label>
                  <textarea
                    className="adm-input adm-textarea"
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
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
            <h3>Delete Education?</h3>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginTop: '1.4rem' }}>
              <button className="btn btn-outline btn-sm" onClick={() => setDeleteConfirm(null)}>
                Cancel
              </button>
              <button
                className="btn btn-sm"
                style={{ background: '#ef4444', color: '#fff', border: 'none' }}
                onClick={async () => {
                  await deleteEducation(deleteConfirm);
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

export default AdminEducation;
