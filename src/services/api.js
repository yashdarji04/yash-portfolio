import axios from 'axios';

// Base URL - proxy is configured in package.json
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

// Handle 401 globally
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(err);
  }
);

// ─── Auth ─────────────────────────────────────────────────────────
export const loginAdmin = (data) => API.post('/api/auth/login', data);
export const logoutAdmin = () => API.post('/api/auth/logout');
export const getMe = () => API.get('/api/auth/me');
export const changePassword = (data) => API.put('/api/auth/change-password', data);

// ─── Public ───────────────────────────────────────────────────────
export const getProfile = () => API.get('/api/profile');
export const getSkills = () => API.get('/api/skills');
export const getProjects = () => API.get('/api/projects');
export const getExperience = () => API.get('/api/experience');
export const getEducation = () => API.get('/api/education');
export const getServices = () => API.get('/api/services');
export const getActiveResume = () => API.get('/api/resume/active');
export const getSocialLinks = () => API.get('/api/social-links');
export const getSettings = () => API.get('/api/settings');
export const submitContact = (data) => API.post('/api/contact', data);

// ─── Admin — Profile ──────────────────────────────────────────────
export const updateProfile = (data) => API.put('/api/profile', data);
export const uploadProfileImage = (formData) =>
  API.post('/api/profile/image', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

// ─── Admin — Skills ───────────────────────────────────────────────
export const createSkill = (data) => API.post('/api/skills', data);
export const updateSkill = (id, data) => API.put(`/api/skills/${id}`, data);
export const deleteSkill = (id) => API.delete(`/api/skills/${id}`);

// ─── Admin — Projects ─────────────────────────────────────────────
export const getAdminProjects = () => API.get('/api/projects');
export const createProject = (formData) =>
  API.post('/api/projects', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateProject = (id, formData) =>
  API.put(`/api/projects/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteProject = (id) => API.delete(`/api/projects/${id}`);

// ─── Admin — Experience ───────────────────────────────────────────
export const createExperience = (data) => API.post('/api/experience', data);
export const updateExperience = (id, data) => API.put(`/api/experience/${id}`, data);
export const deleteExperience = (id) => API.delete(`/api/experience/${id}`);

// ─── Admin — Education ────────────────────────────────────────────
export const createEducation = (data) => API.post('/api/education', data);
export const updateEducation = (id, data) => API.put(`/api/education/${id}`, data);
export const deleteEducation = (id) => API.delete(`/api/education/${id}`);

// ─── Admin — Services ─────────────────────────────────────────────
export const createService = (data) => API.post('/api/services', data);
export const updateService = (id, data) => API.put(`/api/services/${id}`, data);
export const deleteService = (id) => API.delete(`/api/services/${id}`);

// ─── Admin — Resume ───────────────────────────────────────────────
export const getAllResumes = () => API.get('/api/resume');
export const uploadResume = (formData) =>
  API.post('/api/resume/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const setActiveResume = (id) => API.patch(`/api/resume/${id}/activate`);
export const deleteResume = (id) => API.delete(`/api/resume/${id}`);

// ─── Admin — Messages ─────────────────────────────────────────────
export const getMessages       = (params) => API.get('/api/admin/messages', { params });
export const getMessageById    = (id)     => API.get(`/api/admin/messages/${id}`);
export const markAsRead        = (id)     => API.patch(`/api/admin/messages/${id}/read`);
export const markAsArchived    = (id)     => API.patch(`/api/admin/messages/${id}/archive`);
export const updateMsgStatus   = (id, status) => API.patch(`/api/admin/messages/${id}/status`, { status });
export const deleteMessage     = (id)     => API.delete(`/api/admin/messages/${id}`);

// ─── Admin — Social Links ─────────────────────────────────────────
export const createSocialLink = (data) => API.post('/api/social-links', data);
export const updateSocialLink = (id, data) => API.put(`/api/social-links/${id}`, data);
export const deleteSocialLink = (id) => API.delete(`/api/social-links/${id}`);

// ─── Admin — Settings ─────────────────────────────────────────────
export const updateSettings = (data) => API.put('/api/settings', data);

// ─── Dashboard ────────────────────────────────────────────────────
export const getDashboardStats = () => API.get('/api/dashboard/stats');

export default API;
