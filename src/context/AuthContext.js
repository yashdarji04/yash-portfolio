import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginAdmin, logoutAdmin, getMe } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Remove any legacy localStorage token entries from earlier versions
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');

    let mounted = true;
    getMe()
      .then((res) => {
        if (mounted && res.data?.success) {
          setUser(res.data.user);
        }
      })
      .catch(() => {
        if (mounted) setUser(null);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const login = async (email, password) => {
    const res = await loginAdmin({ email, password });
    const { user: userData } = res.data;
    setUser(userData);
    return userData;
  };

  const logout = async () => {
    try {
      await logoutAdmin();
    } catch {
      // Clear local session state even if network call fails
    } finally {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
