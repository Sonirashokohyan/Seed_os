import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@features/profile/hooks/hooks';
import { deleteAccount } from '@features/profile/profileSlice';
import { showNotification } from '@mantine/notifications';
import { ButtonComponent } from '@shared/styles/Button';
import { MainDiv, ButtonDiv, InputContainer, StyledPasswordInput, WarningText, Description } from '@shared/styles/Modals';

interface DeleteAccountProps {
  onCancel?: () => void;
}

const DeleteAccount: React.FC<DeleteAccountProps> = ({ onCancel }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCancel = () => {
    setError(null);
    onCancel?.();
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setError(null);
  };

  const handleDelete = async () => {
    if (!password.trim()) {
      setError('Please enter your password');
      showNotification({
        title: 'Validation Error',
        message: 'Please enter your password',
        color: 'red',
      });
      return;
    }

    setIsDeleting(true);
    setError(null);

    try {
      const resultAction = await dispatch(deleteAccount(password));
      if (deleteAccount.rejected.match(resultAction)) {
        // Handle the rejected case
        const errorPayload = resultAction.payload as { message?: string };
        const errorMessage = errorPayload?.message || 'Failed to delete account';
        setError(errorMessage);
        showNotification({
          title: 'Deletion Failed',
          message: errorMessage,
          color: 'red',
        });
      } else {
        // Success case
        showNotification({
          title: 'Account Deleted',
          message: 'Your account has been permanently deleted',
          color: 'green',
        });
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        onCancel?.();
        navigate('/signup');
      }
    } catch (error: any) {
      console.error('Account deletion failed:', error);
      const errorMessage = error.message || 'Failed to delete account';
      setError(errorMessage);
      showNotification({
        title: 'Deletion Failed',
        message: errorMessage,
        color: 'red',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <MainDiv>
      <h3>Delete Account</h3>
      <WarningText>Important</WarningText>
      <Description>
        When you delete an account, you also delete all data stored in it. 
        A deleted account cannot be restored.
      </Description>

      <InputContainer>
        <p>Enter your password</p>
        <StyledPasswordInput
          type="password"
          value={password}
          onChange={handlePasswordChange}
          placeholder="Enter your current password"
          disabled={isDeleting}
          error={error ? ' ' : undefined} // Pass space to trigger error state without message
        />
        {error && (
          <p style={{ 
            color: 'var(--color-error)', 
            marginTop: '0.5rem', 
            fontSize: '0.875rem',
            textAlign: 'left',
            width: '100%'
          }}>
            {error}
          </p>
        )}
      </InputContainer>

      <ButtonDiv>
        <ButtonComponent
          $backgroundColor="var(--color-third)"
          $height="3rem"
          $borderRadius="20px"
          $textColor="var(--color-black)"
          $width="48%"
          onClick={handleCancel}
          disabled={isDeleting}
        >
          Cancel
        </ButtonComponent>
        <ButtonComponent
          $backgroundColor="var(--color-error)"
          $height="3rem"
          $borderRadius="20px"
          $textColor="var(--color-background)"
          $width="48%"
          onClick={handleDelete}
          loading={isDeleting}
          disabled={isDeleting || !password.trim()}
        >
          {isDeleting ? 'Deleting...' : 'Delete Permanently'}
        </ButtonComponent>
      </ButtonDiv>
    </MainDiv>
  );
};

export default DeleteAccount;





// import React, { useState } from 'react';
// import { ButtonComponent } from '@shared/styles/Button';
// import { StyledPasswordInput } from '@shared/styles/Modals';
// import { Description, WarningText ,ButtonDiv ,MainDiv} from '@shared/styles/Modals';


// interface DeleteAccountProps {
//   onCancel?: () => void;
// }

// const DeleteAccount: React.FC<DeleteAccountProps> = ({ onCancel }) => {
//   const [password, setPassword] = useState('');
//   const [isDeleting, setIsDeleting] = useState(false);

//   const handleCancel = () => {
//     if (onCancel) {
//       onCancel();
//     }
//   };

//   const handleDelete = () => {
//     setIsDeleting(true);
//     // Add your delete account logic here
//     console.log('Account deletion initiated');
//     // After deletion, you might want to close the modal and redirect to signup
//   };

//   return (
//     <MainDiv>
//       <h3>Delete Account</h3>
//       <WarningText>Important</WarningText>
//       <Description>
//         When you delete an account, you also delete all data stored in it. 
//         A deleted account cannot be restored.
//       </Description>
      
//       <span>To delete your account, enter your password</span>
//       <StyledPasswordInput
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />
      
//       <ButtonDiv>
//         <ButtonComponent 
//           $backgroundColor='var(--color-third)' 
//           $height='3rem' 
//           $borderRadius='20px' 
//           $textColor='var(--color-black)'
//           $width='48%'
//           onClick={handleCancel}
//         >
//           Cancel
//         </ButtonComponent>
//         <ButtonComponent 
//           $backgroundColor='var(--color-error)' 
//           $height='3rem' 
//           $borderRadius='20px' 
//           $textColor='var(--color-background)'
//           $width='48%'
//           onClick={handleDelete}
//         >
//           {isDeleting ? 'Deleting...' : 'Delete Permanently'}
//         </ButtonComponent>
//       </ButtonDiv>
//     </MainDiv>
//   );
// };

// export default DeleteAccount;