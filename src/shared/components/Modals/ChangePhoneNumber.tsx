import React, { useState, useEffect } from 'react';
import type { E164Number } from 'libphonenumber-js/core';
import { isValidPhoneNumber } from 'libphonenumber-js';
import 'react-phone-number-input/style.css';
import { ButtonComponent } from '@shared/styles/Button';
import { MainDiv, ButtonDiv, InputContainer, StyledPhoneInput } from '@shared/styles/Modals';
import { useAppDispatch, useAppSelector } from '@features/profile/hooks/hooks';
import { patchProfileField } from '@features/profile/profileSlice';
import { showNotification } from '@mantine/notifications';
interface ChangePhoneNumberProps {
  onCancel?: () => void;
}

const ChangePhoneNumber: React.FC<ChangePhoneNumberProps> = ({ onCancel }) => {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.data);
  const [phoneNumber, setPhoneNumber] = useState<E164Number | undefined>();
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Initialize phone number from profile
  useEffect(() => {
    const initialPhoneNumber = profile?.phone as E164Number | undefined;
    console.log('Initial phone number:', initialPhoneNumber, 'Profile:', profile);
    setPhoneNumber(initialPhoneNumber);
  }, [profile]);

  const handleCancel = () => onCancel?.();

  const handlePhoneChange = (value: E164Number | undefined) => {
    setPhoneNumber(value);
    setErrorMessage(null); // Clear error on input change
  };

  const handleSave = async () => {
    if (!phoneNumber) {
      // setErrorMessage('Phone number cannot be empty');
      showNotification({
        title:'Error',
        message:'Phone number cannot be empty',
        color:'red'
      })
      return;
    }

    if (!isValidPhoneNumber(phoneNumber)) {
      // setErrorMessage('Please enter a valid phone number');
      showNotification({
        title:'Invalid Input',
        message:'Please enter a valid phone number',
        color:'red'
      })
      return;
    }

    setIsSaving(true);
    setErrorMessage(null); // Clear any previous error
    try {
      await dispatch(
        patchProfileField({ field: 'phone', value: phoneNumber })
      ).unwrap();
      showNotification({
        title:'success',
        message:'Phone number updated successfully',
        color:'green'
      })
      onCancel?.();
    } catch (error: any) {
      const message = error.message || 'Failed to update phone number';
      setErrorMessage(message);
      console.log('Error:', message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <MainDiv>
      <h3>Change Phone Number</h3>

      <InputContainer>
        <p>New Phone Number</p>
        <StyledPhoneInput
          international
          defaultCountry="RU"
          value={phoneNumber}
          onChange={handlePhoneChange}
          placeholder="Enter phone number"
          disabled={isSaving}
        />
        {errorMessage && (
          <p style={{ color: 'red', marginTop: '0.5rem', fontSize: '0.875rem' }}>
            {errorMessage}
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
          disabled={isSaving || !phoneNumber}
        >
          {isSaving ? 'Saving...' : 'Change Number'}
        </ButtonComponent>
      </ButtonDiv>
    </MainDiv>
  );
};

export default ChangePhoneNumber;



// import { ButtonComponent } from '@shared/styles/Button';
// import React, { useState } from 'react'
// import type { E164Number } from 'libphonenumber-js/core';
// import 'react-phone-number-input/style.css';
// import { MainDiv, ButtonDiv, InputContainer,StyledPhoneInput } from '@shared/styles/Modals';


// interface ChangeNumberProps {
//   onCancel?: () => void;
// }

// const ChangePhoneNumber: React.FC<ChangeNumberProps> = ({ onCancel }) => {
//   const handleCancel = () => {
//     if (onCancel) {
//       onCancel();
//     }
//   }
//   const [CurrentNumber, setCurrentNumber] = useState<E164Number | undefined>();
//   const [NewNumber, setNewNumber] = useState<E164Number | undefined>();

//   return (
//     <MainDiv>
//       <h3>Change Number</h3>
//       <InputContainer>
//         <p>Current Number</p>
//         <StyledPhoneInput
//           international
//           defaultCountry="RU"
//           value={CurrentNumber}
//           onChange={setCurrentNumber}
//           placeholder="Enter phone number"
//         />
//       </InputContainer>
//       <InputContainer>
//         <p>New Number</p>
//         <StyledPhoneInput
//           international
//           defaultCountry="RU"
//           value={NewNumber}
//           onChange={setNewNumber}
//           placeholder="Enter new phone number"
//         />
//       </InputContainer>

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
//           $backgroundColor='var(--color-dark)'
//           $height='3rem'
//           $borderRadius='20px'
//           $textColor='var(--color-background)'
//           $width='48%'
//         >
//           Change Number
//         </ButtonComponent>
//       </ButtonDiv>
//     </MainDiv>
//   )
// }

// export default ChangePhoneNumber