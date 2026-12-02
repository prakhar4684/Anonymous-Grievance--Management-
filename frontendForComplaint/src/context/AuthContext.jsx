import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { adminService } from '../services/adminService';
import { instituteService } from '../services/instituteService';
import { coordinatorService } from '../services/coordinatorService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // ==========================================
  // ADMIN STATE
  // ==========================================
  const [adminToken, setAdminToken] = useState(() => {
    const t = localStorage.getItem('admin_token');
    return t && t !== 'undefined' && t !== 'null' ? t : null;
  });

  const [admin, setAdmin] = useState(() => {
    const saved = localStorage.getItem('admin_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  // ==========================================
  // INSTITUTE STATE
  // ==========================================
  const [instituteToken, setInstituteToken] = useState(() => {
    const t = localStorage.getItem('institute_token');
    return t && t !== 'undefined' && t !== 'null' ? t : null;
  });

  const [institute, setInstitute] = useState(() => {
    const saved = localStorage.getItem('institute_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  // ==========================================
  // COORDINATOR STATE
  // ==========================================
  const [coordinatorToken, setCoordinatorToken] = useState(() => {
    const t = localStorage.getItem('coordinator_token');
    return t && t !== 'undefined' && t !== 'null' ? t : null;
  });

  const [coordinator, setCoordinator] = useState(() => {
    const saved = localStorage.getItem('coordinator_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  const [isLoading, setIsLoading] = useState(false);

  // Sync Admin Storage
  useEffect(() => {
    if (adminToken && adminToken !== 'undefined' && adminToken !== 'null') {
      localStorage.setItem('admin_token', adminToken);
    } else {
      localStorage.removeItem('admin_token');
    }
  }, [adminToken]);

  useEffect(() => {
    if (admin && adminToken) {
      localStorage.setItem('admin_user', JSON.stringify(admin));
    } else if (!adminToken) {
      localStorage.removeItem('admin_user');
    }
  }, [admin, adminToken]);

  // Sync Institute Storage
  useEffect(() => {
    if (instituteToken && instituteToken !== 'undefined' && instituteToken !== 'null') {
      localStorage.setItem('institute_token', instituteToken);
    } else {
      localStorage.removeItem('institute_token');
    }
  }, [instituteToken]);

  useEffect(() => {
    if (institute && instituteToken) {
      localStorage.setItem('institute_user', JSON.stringify(institute));
    } else if (!instituteToken) {
      localStorage.removeItem('institute_user');
    }
  }, [institute, instituteToken]);

  // Sync Coordinator Storage
  useEffect(() => {
    if (coordinatorToken && coordinatorToken !== 'undefined' && coordinatorToken !== 'null') {
      localStorage.setItem('coordinator_token', coordinatorToken);
    } else {
      localStorage.removeItem('coordinator_token');
    }
  }, [coordinatorToken]);

  useEffect(() => {
    if (coordinator && coordinatorToken) {
      localStorage.setItem('coordinator_user', JSON.stringify(coordinator));
    } else if (!coordinatorToken) {
      localStorage.removeItem('coordinator_user');
    }
  }, [coordinator, coordinatorToken]);

  // ==========================================
  // INSTITUTE AUTH ACTIONS
  // ==========================================
  const instituteRegister = useCallback(async (data) => {
    setIsLoading(true);
    try {
      const response = await instituteService.register(data);
      const token = response?.token;
      const org = response?.organization;

      if (token) {
        setInstituteToken(token);
        localStorage.setItem('institute_token', token);
      }
      if (org) {
        setInstitute(org);
        localStorage.setItem('institute_user', JSON.stringify(org));
      }

      return { success: true, data: response };
    } catch (err) {
      return { success: false, error: err.message || 'Institute registration failed' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const instituteLogin = useCallback(async (credentials) => {
    setIsLoading(true);
    try {
      const response = await instituteService.login(credentials);
      const token = response?.token;
      const org = response?.organization;

      if (token) {
        setInstituteToken(token);
        localStorage.setItem('institute_token', token);
      }
      if (org) {
        setInstitute(org);
        localStorage.setItem('institute_user', JSON.stringify(org));
      }

      return { success: true, data: response };
    } catch (err) {
      return { success: false, error: err.message || 'Institute login failed' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const instituteLogout = useCallback(() => {
    setInstituteToken(null);
    setInstitute(null);
    localStorage.removeItem('institute_token');
    localStorage.removeItem('institute_user');
  }, []);

  // ==========================================
  // COORDINATOR AUTH ACTIONS
  // ==========================================
  const coordinatorLogin = useCallback(async (credentials) => {
    setIsLoading(true);
    try {
      const response = await coordinatorService.login(credentials);
      const token = response?.token;
      const coord = response?.coordinator;

      if (token) {
        setCoordinatorToken(token);
        localStorage.setItem('coordinator_token', token);
      }
      if (coord) {
        setCoordinator(coord);
        localStorage.setItem('coordinator_user', JSON.stringify(coord));
      }

      return { success: true, data: response };
    } catch (err) {
      return { success: false, error: err.message || 'Coordinator login failed' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const coordinatorLogout = useCallback(() => {
    setCoordinatorToken(null);
    setCoordinator(null);
    localStorage.removeItem('coordinator_token');
    localStorage.removeItem('coordinator_user');
  }, []);

  // ==========================================
  // ADMIN AUTH ACTIONS (Legacy)
  // ==========================================
  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    try {
      const response = await adminService.login({ email, password });
      const receivedToken = response?.token || response?.accessToken || response?.jwt;
      const adminData = response?.admin || response?.user || { email, name: email.split('@')[0] };

      if (receivedToken) {
        setAdminToken(receivedToken);
        localStorage.setItem('admin_token', receivedToken);
      }
      setAdmin(adminData);
      localStorage.setItem('admin_user', JSON.stringify(adminData));
      
      return { success: true, data: response };
    } catch (err) {
      return { success: false, error: err.message || 'Login failed' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (name, email, password) => {
    setIsLoading(true);
    try {
      const response = await adminService.register({ name, email, password });
      const receivedToken = response?.token || response?.accessToken || response?.jwt;
      const adminData = response?.admin || response?.user || { name, email };

      if (receivedToken) {
        setAdminToken(receivedToken);
        localStorage.setItem('admin_token', receivedToken);
      }
      setAdmin(adminData);
      localStorage.setItem('admin_user', JSON.stringify(adminData));

      return { success: true, data: response };
    } catch (err) {
      return { success: false, error: err.message || 'Registration failed' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setAdminToken(null);
    setAdmin(null);
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
  }, []);

  const value = {
    // Admin
    admin,
    token: adminToken,
    isAuthenticated: !!adminToken && adminToken !== 'undefined' && adminToken !== 'null' && !!admin,
    login,
    register,
    logout,

    // Institute
    institute,
    instituteToken,
    isInstituteAuthenticated: !!instituteToken && instituteToken !== 'undefined' && instituteToken !== 'null',
    instituteRegister,
    instituteLogin,
    instituteLogout,

    // Coordinator
    coordinator,
    coordinatorToken,
    isCoordinatorAuthenticated: !!coordinatorToken && coordinatorToken !== 'undefined' && coordinatorToken !== 'null',
    coordinatorLogin,
    coordinatorLogout,

    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
