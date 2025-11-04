import React, { useState, useEffect } from 'react';
import { ButtonComponent } from '@shared/styles/Button';
import { MainDiv, ButtonDiv, StyledInput } from '@shared/styles/Modals';
import { useAppDispatch, useAppSelector } from '@features/profile/hooks/hooks';
import { showNotification } from '@mantine/notifications';
import { patchProfileField } from '@features/profile/profileSlice';

interface ChangeEmailProps {
  onCancel?: () => void;
  currentProfile?: {
    email: string;
    username?: string;
  } | null;
}

const ChangeEmail: React.FC<ChangeEmailProps> = ({ onCancel, currentProfile }) => {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.data);
  const [email, setEmail] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Initialize email from currentProfile or Redux profile
  useEffect(() => {
    const initialEmail = currentProfile?.email || profile?.email || '';
    setEmail(initialEmail);
  }, [currentProfile, profile]);

  const handleCancel = () => onCancel?.();

  const handleSave = async () => {
    // Validate inputs
    if (!email.trim()) {
      showNotification({
        title: 'Invalid Input',
        message: 'Email cannot be empty',
        color: 'red',
        position: 'top-center',
      });
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showNotification({
        title: 'Invalid Input',
        message: 'Please enter a valid email address',
        color: 'red',
        position: 'top-center',
      });
      return;
    }

    setIsSaving(true);
    try {
      // Update email using refresh token for authentication
      await dispatch(patchProfileField({ field: 'email', value: email })).unwrap();
      showNotification({
        title: 'Success',
        message: 'Email updated successfully',
        color: 'green',
        position: 'top-center',
      });
      onCancel?.();
    } catch (error: any) {
      showNotification({
        title: 'Update Failed',
        message: error.message || 'Failed to update email.',
        color: 'red',
        position: 'top-center',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  return (
    <MainDiv>
      <h3>Change Email</h3>

      <p>New Email</p>
      <StyledInput
        value={email}
        onChange={handleEmailChange}
        placeholder="Enter your email"
        type="email"
        disabled={isSaving}
      />

      <ButtonDiv>
        <ButtonComponent
          $backgroundColor="var(--color-third)"
          $height="3rem"
          $borderRadius="20px"
          $textColor="var(--color-black)"
          $width="48%"
          onClick={handleCancel}
          disabled={isSaving}
        >
          Cancel
        </ButtonComponent>
        <ButtonComponent
          $backgroundColor="var(--color-dark)"
          $height="3rem"
          $borderRadius="20px"
          $textColor="var(--color-background)"
          $width="48%"
          onClick={handleSave}
          loading={isSaving}
          disabled={isSaving || !email.trim()}
        >
          {isSaving ? 'Saving...' : 'Update Email'}
        </ButtonComponent>
      </ButtonDiv>
    </MainDiv>
  );
};

export default ChangeEmail; 