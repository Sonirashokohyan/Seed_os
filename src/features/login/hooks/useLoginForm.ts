
import { useNavigate, useLocation } from 'react-router-dom';
import { loginUser } from '@shared/api/authService';
import { LoginFormData } from '../types';
import { useState } from 'react';
import { showNotification } from '@mantine/notifications';
import { useAuth } from '@shared/contexts/AuthContext';

export const useLoginForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { checkAuth } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      await loginUser({
        username: data.username,
        password: data.password,
      });
      
      
      // Verify auth status after login
      await checkAuth();
      
      showNotification({
        title: 'Success',
        message: 'Logged in successfully!',
        color: 'green',
      });
      
      // Redirect to intended page or dashboard
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    } catch (error: any) {
      setError(
        error.response?.data?.message || 
        error.message || 
        'Login failed. Please check your credentials.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return { onSubmit, isLoading, error };
};

