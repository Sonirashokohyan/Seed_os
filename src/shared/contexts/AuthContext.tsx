// src/shared/contexts/AuthContext.tsx
import { createContext, useContext, ReactNode, useState, useEffect } from 'react';
// import { refreshToken } from '@shared/api/authService';
import { clearAuthTokens } from '@shared/api/axiosInstance';
import { useNavigate } from 'react-router-dom';
import { showNotification } from '@mantine/notifications';
import { useDispatch } from 'react-redux';
import { clearProfile } from '@features/profile/profileSlice';

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  checkAuth: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const checkAuth = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('access_token');
      if (token) {
        // Optional: Verify token isn't expired
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    } catch (error) {
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    clearAuthTokens();
    setIsAuthenticated(false);

    showNotification({
      title: 'Logged out',
      message: 'You have been successfully logged out',
      color: 'green',
    });
    navigate('/login');
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, checkAuth, logout }}>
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