import React, { useEffect, useState } from 'react';
import AdminLayout from '../layout/AdminLayout';
import { getAdminProjects, createProject, updateProject, deleteProject } from '../../../services/api';
import { getMediaUrl } from '../../public/MotionPrimitives';
import toast, { Toaster } from 'react-hot-toast';

const CATEGORIES = ['Full-Stack', 'AI/ML', 'Web', 'Mobile', 'Desktop', 'API', 'Tool', 'Other'];
const EMPTY = {
  title: '',
  description: '',
  technologies: '',
  githubUrl: '',
  demoUrl: '',
  category: 'Web',
  featured: false,
  isActive: true,
};

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [imgFile, setImgFile] = useState(null);

  const load = () =>
    getAdminProjects()
      .then((r) => {
        setProjects(r.data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setForm(EMPTY);
    setEditId(null);
    setImgFile(null);
    setShowDialog(true);
  };

  const openEdit = (p) => {
    setForm({ ...p, technologies: (p.technologies || []).join(', ') });
    setEditId(p._id);
    setImgFile(null);
    setShowDialog(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (imgFile) fd.append('image', imgFile);
      if (editId) await updateProject(editId, fd);
      else await createProject(fd);
      toast.success(editId ? 'Project updated!' : 'Project added!');
      setShowDialog(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProject(id);
      toast.success('Project deleted!');
      setDeleteConfirm(null);
      load();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <AdminLayout title="Projects">
      <Toaster position="top-right" />
      <div className="admin-card">
        <div className="admin-card-header">
          <h3 className="admin-card-title">All Projects ({projects.length})</h3>
          <button className="btn btn-primary btn-sm" onClick={openAdd}>
            <i className="pi pi-plus" /> Add Project
          </button>
        </div>
        <div className="admin-card-body" style={{ padding: 0, overflowX: 'auto' }}>
          {loading ? (
            <div className="spinner" />
          ) : (
            <table className="adm-table">
              <thead>
                <tr>
                  {['Image', 'Title', 'Category', 'Technologies', 'Featured', 'Status', 'Actions'].map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p._id}>
                    <td>
                      {p.image ? (
                        <img
                          src={getMediaUrl(p.image)}
                          alt=""
                          style={{ width: 52, height: 38, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--adm-border)' }}
                        />
                      ) : (
                        <div
                          style={{
                            width: 52,
                            height: 38,
                            background: 'var(--adm-primary-soft)',
                            borderRadius: 8,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--adm-primary-light)',
                          }}
                        >
                          <i className="pi pi-desktop" />
                        </div>
                      )}
                    </td>
                    <td style={{ fontWeight: 600 }}>
                      <div>{p.title}</div>
                      {p.demoUrl && (
                        <a
                          href={p.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{ fontSize: '0.74rem', color: 'var(--adm-primary-light)', fontWeight: 500 }}
                        >
                          {p.demoUrl}
                        </a>
                      )}
                    </td>
                    <td style={{ color: 'var(--adm-text-secondary)' }}>{p.category}</td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                        {(p.technologies || []).slice(0, 3).map((t, i) => (
                          <span key={i} className="tech-badge">
                            {t}
                          </span>
                        ))}
                        {p.technologies?.length > 3 && (
                          <span className="tech-badge">+{p.technologies.length - 3}</span>
                        )}
                      </div>
                    </td>
                    <td>
                      {p.featured ? (
                        <i className="pi pi-star-fill" style={{ color: '#f59e0b' }} />
                      ) : (
                        <span style={{ color: 'var(--adm-text-muted)' }}>—</span>
                      )}
                    </td>
                    <td>
                      <span
                        style={{
                          color: p.isActive ? '#10b981' : '#f87171',
                          fontWeight: 600,
                          fontSize: '0.82rem',
                        }}
                      >
                        {p.isActive ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.45rem' }}>
                        <button className="adm-icon-btn" title="Edit" onClick={() => openEdit(p)}>
                          <i className="pi pi-pencil" />
                        </button>
                        <button
                          className="adm-icon-btn danger"
                          title="Delete"
                          onClick={() => setDeleteConfirm(p._id)}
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
          <div className="adm-modal-box" style={{ maxWidth: 600 }}>
            <div className="adm-modal-header">
              <h3>{editId ? 'Edit Project' : 'Add Project'}</h3>
              <button className="adm-icon-btn" onClick={() => setShowDialog(false)}>
                <i className="pi pi-times" />
              </button>
            </div>
            <form onSubmit={handleSave} style={{ padding: '1.4rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
                <div className="adm-field" style={{ gridColumn: '1/-1' }}>
                  <label>Title *</label>
                  <input
                    className="adm-input"
                    value={form.title}
                    onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    required
                  />
                </div>
                <div className="adm-field" style={{ gridColumn: '1/-1' }}>
                  <label>Description *</label>
                  <textarea
                    className="adm-input adm-textarea"
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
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
                  <label>Technologies (comma-separated)</label>
                  <input
                    className="adm-input"
                    value={form.technologies}
                    onChange={(e) => setForm((p) => ({ ...p, technologies: e.target.value }))}
                    placeholder="React, Node.js, ..."
                  />
                </div>
                <div className="adm-field">
                  <label>GitHub URL</label>
                  <input
                    className="adm-input"
                    value={form.githubUrl}
                    onChange={(e) => setForm((p) => ({ ...p, githubUrl: e.target.value }))}
                    placeholder="https://github.com/..."
                  />
                </div>
                <div className="adm-field">
                  <label>Live Demo URL</label>
                  <input
                    className="adm-input"
                    value={form.demoUrl}
                    onChange={(e) => setForm((p) => ({ ...p, demoUrl: e.target.value }))}
                    placeholder="https://..."
                  />
                </div>
                <div className="adm-field">
                  <label>Project Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImgFile(e.target.files[0])}
                    style={{ color: 'var(--adm-text-secondary)', fontSize: '0.84rem' }}
                  />
                </div>
                <div className="adm-field" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
                    />
                    Mark as Featured
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={form.isActive}
                      onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
                    />
                    Active (visible on portfolio)
                  </label>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowDialog(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
                  {saving ? 'Saving...' : editId ? 'Update' : 'Add Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div className="adm-modal-backdrop">
          <div className="adm-modal-box" style={{ maxWidth: 380, padding: '1.75rem', textAlign: 'center' }}>
            <i className="pi pi-exclamation-triangle" style={{ fontSize: '2.2rem', color: '#f87171', marginBottom: '0.75rem' }} />
            <h3 style={{ marginBottom: '0.45rem' }}>Delete Project?</h3>
            <p style={{ color: 'var(--adm-text-muted)', marginBottom: '1.4rem', fontSize: '0.88rem' }}>
              This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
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

export default AdminProjects;
