import React from 'react';
import IndividualForm from './IndividualForm';
import LegalForm from './LegalForm';
import {
  FormTitle, CardRegister, StyledSegmentedControl, LoginText
} from '../styles'
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@shared/contexts/AuthContext';

const RegisterForm = () => {
  const [accountType, setAccountType] = React.useState<'individual' | 'legal'>('individual');
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const handleLoginRedirect = () => {
    navigate('/login', { state: { from: location.state?.from } });
  };

  // Redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  return (
    <CardRegister>
      <FormTitle>Registration</FormTitle>

      <StyledSegmentedControl
        fullWidth
        value={accountType}
        onChange={(value) => setAccountType(value as 'individual' | 'legal')}
        data={[
          { label: 'Individual', value: 'individual' },
          { label: 'Organization', value: 'legal' },
        ]}
        mb="xl"
      />
      {accountType === 'individual' ? <IndividualForm /> : <LegalForm />}

      <LoginText>
        Already have an account?{' '}
        <span 
          onClick={handleLoginRedirect}
          style={{ color: '#228be6', fontWeight: 500, cursor: 'pointer' }}
        >
          Login
        </span>
      </LoginText>
    </CardRegister>
  );
};

export default RegisterForm;