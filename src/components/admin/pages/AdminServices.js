import React, { useEffect, useState } from 'react';
import AdminLayout from '../layout/AdminLayout';
import { getServices, createService, updateService, deleteService } from '../../../services/api';
import toast, { Toaster } from 'react-hot-toast';

const ICONS = [
  'pi pi-code',
  'pi pi-desktop',
  'pi pi-server',
  'pi pi-globe',
  'pi pi-mobile',
  'pi pi-database',
  'pi pi-pencil',
  'pi pi-cog',
];
const EMPTY = { title: '', description: '', icon: 'pi pi-code', isActive: true };

const AdminServices = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const load = () =>
    getServices()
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
      if (editId) await updateService(editId, form);
      else await createService(form);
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
    <AdminLayout title="Services">
      <Toaster position="top-right" />
      <div className="admin-card">
        <div className="admin-card-header">
          <h3 className="admin-card-title">Services ({items.length})</h3>
          <button className="btn btn-primary btn-sm" onClick={openAdd}>
            <i className="pi pi-plus" /> Add Service
          </button>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem',
            padding: '1.4rem',
          }}
        >
          {loading ? (
            <div className="spinner" />
          ) : (
            items.map((item) => (
              <div
                key={item._id}
                style={{
                  background: 'var(--adm-bg-muted)',
                  border: '1px solid var(--adm-border)',
                  borderRadius: 12,
                  padding: '1.25rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.85rem' }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 9,
                      background: 'var(--adm-primary-soft)',
                      color: 'var(--adm-primary-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <i className={item.icon || 'pi pi-code'} style={{ fontSize: '1.1rem' }} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: item.isActive ? '#10b981' : '#f87171',
                    }}
                  >
                    {item.isActive ? 'Active' : 'Hidden'}
                  </span>
                </div>
                <h4 style={{ marginBottom: '0.45rem' }}>{item.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--adm-text-secondary)', marginBottom: '1rem' }}>
                  {item.description}
                </p>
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
          <div className="adm-modal-box" style={{ maxWidth: 480 }}>
            <div className="adm-modal-header">
              <h3>{editId ? 'Edit Service' : 'Add Service'}</h3>
              <button className="adm-icon-btn" onClick={() => setShowDialog(false)}>
                <i className="pi pi-times" />
              </button>
            </div>
            <form onSubmit={handleSave} style={{ padding: '1.4rem' }}>
              <div className="adm-field">
                <label>Title *</label>
                <input
                  className="adm-input"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  required
                />
              </div>
              <div className="adm-field">
                <label>Description *</label>
                <textarea
                  className="adm-input adm-textarea"
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  required
                />
              </div>
              <div className="adm-field">
                <label>Icon</label>
                <select
                  className="adm-input"
                  value={form.icon}
                  onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
                >
                  {ICONS.map((ic) => (
                    <option key={ic} value={ic}>
                      {ic}
                    </option>
                  ))}
                </select>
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
            <h3>Delete Service?</h3>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginTop: '1.4rem' }}>
              <button className="btn btn-outline btn-sm" onClick={() => setDeleteConfirm(null)}>
                Cancel
              </button>
              <button
                className="btn btn-sm"
                style={{ background: '#ef4444', color: '#fff', border: 'none' }}
                onClick={async () => {
                  await deleteService(deleteConfirm);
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

export default AdminServices;
