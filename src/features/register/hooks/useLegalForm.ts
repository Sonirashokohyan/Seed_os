// @features/hooks/useLegalForm.ts
import { signupLegalEntity } from '@shared/api/authService';
import { LegalFormData } from '../types';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export const useLegalForm = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: LegalFormData) => {
    setIsLoading(true);
    try {
      await signupLegalEntity({
        username: data.email, // or use a separate username field
        email: data.email,
        org_name: data.organization,
        inn: data.inn,
        password: data.password,
      });
      navigate('/');
    } finally {
      setIsLoading(false);
    }
  };

  return { onSubmit, isLoading };
};