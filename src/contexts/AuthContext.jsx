import React, { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import { authService } from '../api/services/auth.service';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = storage.getToken();
      if (token) {
        try {
          // Pre-fill from local storage for fast UI render
          const localUser = storage.getUser();
          if (localUser) {
            setUser(localUser);
            setIsAuthenticated(true);
          }
          
          // Silently fetch fresh profile in background
          const response = await authService.getProfile();
          setUser(response.data);
          storage.setUser(response.data);
          setIsAuthenticated(true);
        } catch (error) {
          // Handled by interceptor, clear auth if 401
          console.error("Auth init failed:", error);
          storage.clearAuth();
          setUser(null);
          setIsAuthenticated(false);
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, []);

  const login = (data) => {
    storage.setToken(data.accessToken);
    if(data.refreshToken) storage.setRefreshToken(data.refreshToken);
    storage.setUser(data.user);
    setUser(data.user);
    setIsAuthenticated(true);
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout API failed, forcing local logout", error);
    } finally {
      storage.clearAuth();
      setUser(null);
      setIsAuthenticated(false);
      window.location.href = '/login';
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
