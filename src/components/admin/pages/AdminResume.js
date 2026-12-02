import React, { useEffect, useState } from 'react';
import AdminLayout from '../layout/AdminLayout';
import { getAllResumes, uploadResume, setActiveResume, deleteResume } from '../../../services/api';
import { getMediaUrl } from '../../public/MotionPrimitives';
import toast, { Toaster } from 'react-hot-toast';

const AdminResume = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const load = () =>
    getAllResumes()
      .then((r) => {
        setResumes(r.data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      toast.error('Only PDF files allowed');
      return;
    }
    setUploading(true);
    const fd = new FormData();
    fd.append('resume', file);
    try {
      await uploadResume(fd);
      toast.success('Resume uploaded and set as active!');
      load();
    } catch {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSetActive = async (id) => {
    try {
      await setActiveResume(id);
      toast.success('Resume set as active!');
      load();
    } catch {
      toast.error('Failed');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteResume(id);
      toast.success('Resume deleted!');
      load();
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <AdminLayout title="Resume">
      <Toaster position="top-right" />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.25rem',
          alignItems: 'start',
        }}
      >
        <div className="admin-card">
          <div className="admin-card-header">
            <h3 className="admin-card-title">Upload Resume</h3>
          </div>
          <div className="admin-card-body" style={{ textAlign: 'center' }}>
            <div
              style={{
                border: '1.5px dashed var(--adm-border-hover)',
                borderRadius: 12,
                padding: '2.75rem 1.75rem',
                background: 'var(--adm-bg-muted)',
                marginBottom: '1rem',
              }}
            >
              <i
                className="pi pi-file-pdf"
                style={{ fontSize: '2.5rem', color: 'var(--adm-primary-light)', marginBottom: '0.85rem', display: 'block' }}
              />
              <p style={{ color: 'var(--adm-text-secondary)', marginBottom: '1.1rem', fontSize: '0.88rem' }}>
                Upload your resume PDF file. It will be automatically set as active.
              </p>
              <label className="btn btn-primary btn-sm" style={{ cursor: 'pointer' }}>
                <i className="pi pi-upload" /> {uploading ? 'Uploading...' : 'Choose PDF File'}
                <input
                  type="file"
                  accept=".pdf"
                  style={{ display: 'none' }}
                  onChange={handleUpload}
                  disabled={uploading}
                />
              </label>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--adm-text-muted)' }}>Max file size: 10MB · PDF only</p>
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card-header">
            <h3 className="admin-card-title">Uploaded Resumes</h3>
          </div>
          <div style={{ padding: 0 }}>
            {loading ? (
              <div className="spinner" />
            ) : resumes.length === 0 ? (
              <p style={{ padding: '2rem', textAlign: 'center', color: 'var(--adm-text-muted)' }}>
                No resumes uploaded yet
              </p>
            ) : (
              resumes.map((r) => (
                <div
                  key={r._id}
                  style={{
                    padding: '1rem 1.4rem',
                    borderBottom: '1px solid var(--adm-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <i className="pi pi-file-pdf" style={{ color: 'var(--adm-primary-light)' }} />
                      <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{r.fileName}</span>
                      {r.isActive && (
                        <span
                          style={{
                            background: 'rgba(16, 185, 129, 0.14)',
                            color: '#10b981',
                            padding: '0.12rem 0.55rem',
                            borderRadius: '999px',
                            fontSize: '0.7rem',
                            fontWeight: 600,
                          }}
                        >
                          Active
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--adm-text-muted)', marginTop: '0.2rem' }}>
                      {new Date(r.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                    <a
                      href={getMediaUrl(r.fileUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="adm-icon-btn"
                      title="Preview"
                    >
                      <i className="pi pi-eye" />
                    </a>
                    {!r.isActive && (
                      <button
                        className="btn btn-sm"
                        style={{
                          background: 'rgba(16, 185, 129, 0.12)',
                          color: '#10b981',
                          border: '1px solid rgba(16, 185, 129, 0.28)',
                        }}
                        onClick={() => handleSetActive(r._id)}
                      >
                        Set Active
                      </button>
                    )}
                    <button className="adm-icon-btn danger" title="Delete" onClick={() => handleDelete(r._id)}>
                      <i className="pi pi-trash" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminResume;
