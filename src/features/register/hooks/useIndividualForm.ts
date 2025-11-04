import { signupIndividual } from '@shared/api/authService';
import { IndividualFormData } from '../types';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export const useIndividualForm = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: IndividualFormData) => {
    setIsLoading(true);
    try {
      await signupIndividual({
        name:data.name,
        username: data.username,
        email: data.email,
        password: data.password,
      });
      navigate('/'); // Redirect after successful registration
    } finally {
      setIsLoading(false);
    }
  };

  return { onSubmit, isLoading };
};