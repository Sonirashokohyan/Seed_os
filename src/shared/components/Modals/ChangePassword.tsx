import React, { useState } from 'react';
import { useAppDispatch } from '@features/profile/hooks/hooks';
import { changePassword, fetchAndSaveProfile } from '@features/profile/profileSlice';
import { ButtonComponent } from '@shared/styles/Button';
import { MainDiv, ButtonDiv, PasswordText, StyledPasswordInput } from '@shared/styles/Modals';
import { showNotification } from '@mantine/notifications';
import { useProfile } from '@features/profile/hooks/useProfile';

interface ChangePasswordProps {
  onCancel?: () => void;
}

const ChangePassword: React.FC<ChangePasswordProps> = ({ onCancel }) => {
  const dispatch = useAppDispatch();
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessageOld, setErrorMessageOld] = useState<string | null>(null);
  const [errorMessageNew, setErrorMessageNew] = useState<string | null>(null);
  const [errorMessageConfirm, setErrorMessageConfirm] = useState<string | null>(null);
  const { refetch } = useProfile()
  const handleCancel = () => onCancel?.();

  const handleOldPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setOldPassword(e.target.value);
    setErrorMessageOld(null); // Clear error on input change
  };

  const handleNewPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewPassword(e.target.value);
    setErrorMessageNew(null); // Clear error on input change
    setErrorMessageConfirm(null); // Clear confirm error
  };

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
    setErrorMessageConfirm(null); // Clear error on input change
  };

  const handleSave = async () => {
    // Client-side validation
    if (!oldPassword.trim()) {
      setErrorMessageOld('Old password cannot be empty');
      showNotification({
        title: 'Invalid Input',
        message: 'Error: Old password cannot be empty',
        color: 'red',
      });
      console.log('Notification triggered: Error: Old password cannot be empty');
      return;
    }
    if (!newPassword.trim()) {
      setErrorMessageNew('New password cannot be empty');
      showNotification({
        title: 'Invalid Input',
        message: 'Error: New password cannot be empty',
        color: 'red',
      });
      console.log('Notification triggered: Error: New password cannot be empty');
      return;
    }
    if (!confirmPassword.trim()) {
      setErrorMessageConfirm('Please confirm your new password');
      showNotification({
        title: 'Invalid Input',
        message: 'Error: Confirm password cannot be empty',
        color: 'red',
      });
      console.log('Notification triggered: Error: Confirm password cannot be empty');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMessageConfirm('Passwords do not match');
      showNotification({
        title: 'Invalid Input',
        message: 'Error: Passwords do not match',
        color: 'red',
      });
      console.log('Notification triggered: Error: Passwords do not match');
      return;
    }

    setIsSaving(true);
    setErrorMessageOld(null);
    setErrorMessageNew(null);
    setErrorMessageConfirm(null);

    try {
      await dispatch(changePassword({ oldPassword, newPassword })).unwrap();

      await refetch()
      showNotification({
        title: 'Success',
        message: 'Success: Password updated successfully',
        color: 'green',
      });
      console.log('Notification triggered: Success: Password updated successfully');
      onCancel?.();
    } catch (error: any) {
      let errorMessage = 'Failed to change password';
      let targetField = '';

      try {
        const parsedError = JSON.parse(error.message);
        errorMessage = parsedError.message || errorMessage;
        targetField = parsedError.field || '';
      } catch {
        errorMessage = error.message || errorMessage;
      }

      if (targetField === 'old_password') {
        setErrorMessageOld(errorMessage);
      } else if (targetField === 'new_password') {
        setErrorMessageNew(errorMessage);
      } else {
        setErrorMessageNew(errorMessage); // Default to new_password for generic errors
      }
      showNotification({
        title: 'Update Failed',
        message: `Error: ${errorMessage}`,
        color: 'red',
      });
      console.log('Notification triggered: Error:', errorMessage);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <MainDiv>
      <h3>Change Password</h3>

      <PasswordText>
        <p>Current Password</p>
        <p>Forgot Password?</p>
      </PasswordText>
      <StyledPasswordInput
        type="password"
        value={oldPassword}
        onChange={handleOldPasswordChange}
        placeholder="Enter your current password"
        disabled={isSaving}
      />
      {errorMessageOld && (
        <p style={{ color: 'red', marginTop: '0.5rem', fontSize: '0.875rem' }}>
          {errorMessageOld}
        </p>
      )}

      <p>New Password</p>
      <StyledPasswordInput
        type="password"
        value={newPassword}
        onChange={handleNewPasswordChange}
        placeholder="Enter your New password"
        disabled={isSaving}
      />
      {errorMessageNew && (
        <p style={{ color: 'red', marginTop: '0.5rem', fontSize: '0.875rem' }}>
          {errorMessageNew}
        </p>
      )}

      <p>Confirm New Password</p>
      <StyledPasswordInput
        type="password"
        value={confirmPassword}
        onChange={handleConfirmPasswordChange}
        placeholder="Confirm your password"
        disabled={isSaving}
      />
      {errorMessageConfirm && (
        <p style={{ color: 'red', marginTop: '0.5rem', fontSize: '0.875rem' }}>
          {errorMessageConfirm}
        </p>
      )}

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
          disabled={isSaving || !oldPassword.trim() || !newPassword.trim() || !confirmPassword.trim()}
        >
          {isSaving ? 'Saving...' : 'Update Password'}
        </ButtonComponent>
      </ButtonDiv>
    </MainDiv>
  );
};

export default ChangePassword;