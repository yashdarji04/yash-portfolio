import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Styles
import './styles/global.css';
import './styles/portfolio.css';
import './styles/admin.css';
import 'primeicons/primeicons.css';

// Public Layout Components
import PublicNavbar from './components/public/PublicNavbar';
import PublicFooter from './components/public/PublicFooter';

// Public Pages
import HomePage from './pages/HomePage';
import ProjectsSection from './components/public/ProjectsSection';
import ContactSection from './components/public/ContactSection';

// Admin Pages
import AdminLogin from './components/admin/pages/AdminLogin';
import AdminDashboard from './components/admin/pages/AdminDashboard';
import AdminProfile from './components/admin/pages/AdminProfile';
import AdminProjects from './components/admin/pages/AdminProjects';
import AdminSkills from './components/admin/pages/AdminSkills';
import AdminExperience from './components/admin/pages/AdminExperience';
import AdminEducation from './components/admin/pages/AdminEducation';
import AdminServices from './components/admin/pages/AdminServices';
import AdminResume from './components/admin/pages/AdminResume';
import AdminMessages from './components/admin/pages/AdminMessages';
import AdminSocial from './components/admin/pages/AdminSocial';
import AdminSettings from './components/admin/pages/AdminSettings';

// Preloader
const Preloader = ({ visible }) => (
  <div id="preloader" className={visible ? '' : 'hidden'}>
    <div style={{ textAlign: 'center' }}>
      <div
        style={{
          fontSize: '2.25rem',
          fontWeight: 800,
          letterSpacing: '-0.04em',
          marginBottom: '0.9rem',
          fontFamily: 'var(--font-mono)',
        }}
        className="text-gradient"
      >
        YD.
      </div>
      <div className="spinner" />
    </div>
  </div>
);

// Public layout wrapper
const PublicLayout = ({ children }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  if (isAdmin) return children;
  return (
    <>
      <PublicNavbar />
      <main style={{ paddingTop: '60px' }}>{children}</main>
      <PublicFooter />
    </>
  );
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<HomePage />} />
      <Route
        path="/projects"
        element={
          <div style={{ paddingTop: '2rem' }}>
            <ProjectsSection />
          </div>
        }
      />
      <Route
        path="/contact"
        element={
          <div style={{ paddingTop: '2rem' }}>
            <ContactSection />
          </div>
        }
      />

      {/* Admin routes */}
      <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/profile" element={<AdminProfile />} />
      <Route path="/admin/projects" element={<AdminProjects />} />
      <Route path="/admin/skills" element={<AdminSkills />} />
      <Route path="/admin/experience" element={<AdminExperience />} />
      <Route path="/admin/education" element={<AdminEducation />} />
      <Route path="/admin/services" element={<AdminServices />} />
      <Route path="/admin/resume" element={<AdminResume />} />
      <Route path="/admin/messages" element={<AdminMessages />} />
      <Route path="/admin/social" element={<AdminSocial />} />
      <Route path="/admin/settings" element={<AdminSettings />} />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 550);
    return () => clearTimeout(t);
  }, []);

  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Preloader visible={loading} />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border)',
              },
            }}
          />
          {!loading && (
            <PublicLayout>
              <AppRoutes />
            </PublicLayout>
          )}
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
