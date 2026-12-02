import React, { useEffect, useState } from 'react';
import AdminLayout from '../layout/AdminLayout';
import { getProfile, updateProfile, uploadProfileImage } from '../../../services/api';
import { getMediaUrl } from '../../public/MotionPrimitives';
import toast, { Toaster } from 'react-hot-toast';

const AdminProfile = () => {
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [titles, setTitles] = useState('');

  useEffect(() => {
    getProfile()
      .then((r) => {
        const p = r.data.data || {};
        setProfile(p);
        setTitles((p.titles || []).join(', '));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleChange = (e) => setProfile((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile({
        ...profile,
        titles: titles
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      });
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await uploadProfileImage(formData);
      setProfile((prev) => ({ ...prev, profileImage: res.data.imageUrl }));
      toast.success('Profile image updated!');
    } catch {
      toast.error('Image upload failed');
    }
  };

  const renderField = (label, name, type = 'text', placeholder = '') => (
    <div className="adm-field">
      <label>{label}</label>
      <input
        className="adm-input"
        type={type}
        name={name}
        value={profile[name] || ''}
        onChange={handleChange}
        placeholder={placeholder}
      />
    </div>
  );

  return (
    <AdminLayout title="Profile">
      <Toaster position="top-right" />
      {loading ? (
        <div className="spinner" />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
            alignItems: 'start',
          }}
        >
          {/* Image Card */}
          <div className="admin-card">
            <div className="admin-card-header">
              <h3 className="admin-card-title">Profile Photo</h3>
            </div>
            <div className="admin-card-body" style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: 128,
                  height: 128,
                  borderRadius: '20px',
                  margin: '0 auto 1.1rem',
                  overflow: 'hidden',
                  background: 'var(--adm-primary-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.75rem',
                  border: '1px solid var(--adm-border)',
                }}
              >
                {profile.profileImage ? (
                  <img
                    src={getMediaUrl(profile.profileImage)}
                    alt="Profile"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <i className="pi pi-user" style={{ fontSize: '2.5rem', color: 'var(--adm-primary-light)' }} />
                )}
              </div>
              <label className="btn btn-ghost btn-sm" style={{ cursor: 'pointer' }}>
                <i className="pi pi-camera" /> Upload Photo
                <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageUpload} />
              </label>
              <p style={{ fontSize: '0.76rem', color: 'var(--adm-text-muted)', marginTop: '0.6rem' }}>
                Max 10MB · JPG, PNG, WebP
              </p>
            </div>
          </div>

          {/* Details */}
          <div className="admin-card" style={{ gridColumn: 'span 2' }}>
            <div className="admin-card-header">
              <h3 className="admin-card-title">Personal Information</h3>
              <button className="btn btn-primary btn-sm" onClick={handleSave} disabled={saving}>
                <i className="pi pi-save" /> {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
            <div className="admin-card-body">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0 1rem' }}>
                {renderField('Full Name', 'name', 'text', 'Yash Darji')}
                {renderField('Primary Title', 'title', 'text', 'AI/ML Engineer & Full-Stack Developer')}
                {renderField('Email', 'email', 'email', 'yashdarji7013@gmail.com')}
                {renderField('Phone', 'phone', 'text', '+91 8490028538')}
                {renderField('Location', 'location', 'text', 'Ahmedabad, Gujarat')}
                <div className="adm-field">
                  <label>Availability</label>
                  <select
                    className="adm-input"
                    name="availability"
                    value={profile.availability || 'Open to Work'}
                    onChange={handleChange}
                  >
                    <option>Available</option>
                    <option>Open to Work</option>
                    <option>Busy</option>
                  </select>
                </div>
                {renderField('Years of Experience', 'yearsOfExperience', 'text', '1+')}
                {renderField('Projects Completed', 'projectsCompleted', 'text', '10+')}
              </div>

              <div className="adm-field">
                <label>Typewriter Titles (comma-separated)</label>
                <input
                  className="adm-input"
                  value={titles}
                  onChange={(e) => setTitles(e.target.value)}
                  placeholder="React Developer, Full Stack Developer, ..."
                />
              </div>
              <div className="adm-field">
                <label>Short Bio (Hero section)</label>
                <textarea
                  className="adm-input adm-textarea"
                  name="bio"
                  value={profile.bio || ''}
                  onChange={handleChange}
                  placeholder="Short intro for hero section..."
                />
              </div>
              <div className="adm-field">
                <label>About Me (About section)</label>
                <textarea
                  className="adm-input adm-textarea"
                  name="about"
                  value={profile.about || ''}
                  onChange={handleChange}
                  style={{ minHeight: '120px' }}
                  placeholder="Full about description..."
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0 1rem' }}>
                {renderField('GitHub URL', 'githubUrl', 'text', 'https://github.com/...')}
                {renderField('LinkedIn URL', 'linkedinUrl', 'text', 'https://linkedin.com/in/...')}
                {renderField('Twitter URL', 'twitterUrl', 'text', 'https://twitter.com/...')}
                {renderField('Instagram URL', 'instagramUrl', 'text', 'https://instagram.com/...')}
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminProfile;
