import React, { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  FaLock,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaSignInAlt,
  FaArrowLeft,
} from 'react-icons/fa';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';
import { SpotlightBeam } from '../../public/MotionPrimitives';
import toast, { Toaster } from 'react-hot-toast';
import '../../../styles/admin.css';
import '../../../styles/global.css';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const { login, isAuthenticated, loading: authLoading } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  // Ensure credentials are blank on mount so browser autofill does not pre-display them
  useEffect(() => {
    setEmail('');
    setPassword('');
  }, []);

  if (authLoading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-dark)',
        }}
      >
        <div className="spinner" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }
    setLoading(true);
    try {
      await login(email.trim(), password);
      toast.success('Welcome back, Yash!');
      navigate('/admin/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Toaster position="top-right" />
      <div className="admin-login-page bg-grid-pattern" data-theme={theme}>
        <SpotlightBeam />

        <div className="admin-login-card animate-fadeInUp">
          <div className="admin-login-logo">
            <div className="admin-login-badge">YD</div>
            <h1>Portfolio Admin</h1>
            <p>Sign in to manage Yash Darji&apos;s portfolio content</p>
          </div>

          <form onSubmit={handleSubmit} autoComplete="off">
            <div className="adm-field">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <FaEnvelope style={{ color: 'var(--adm-primary)' }} />
                Email Address
              </label>
              <input
                type="email"
                name="admin_identifier"
                className="adm-input"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setUnlocked(true)}
                onPointerDown={() => setUnlocked(true)}
                readOnly={!unlocked}
                autoComplete="off"
                required
              />
            </div>

            <div className="adm-field">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <FaLock style={{ color: 'var(--adm-primary)' }} />
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  name="admin_passcode"
                  className="adm-input"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setUnlocked(true)}
                  onPointerDown={() => setUnlocked(true)}
                  readOnly={!unlocked}
                  autoComplete="new-password"
                  style={{ paddingRight: '2.75rem' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  style={{
                    position: 'absolute',
                    right: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--adm-text-muted)',
                    fontSize: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '0.5rem', padding: '0.85rem' }}
            >
              {loading ? (
                'Signing in...'
              ) : (
                <>
                  <FaSignInAlt /> Sign In to Dashboard
                </>
              )}
            </button>
          </form>

          <div
            style={{
              textAlign: 'center',
              marginTop: '1.5rem',
              paddingTop: '1.15rem',
              borderTop: '1px solid var(--adm-border)',
            }}
          >
            <a
              href="/"
              style={{
                fontSize: '0.86rem',
                color: 'var(--adm-text-secondary)',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <FaArrowLeft /> Back to Public Portfolio
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
