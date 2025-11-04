import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Input, PasswordInput, Loader, Notification, Stack } from '@mantine/core';
import { InputWrapper, PasswordWrapper, CustomRadio, StyledButton, NotificationContainer, NotificationWrapper } from '../styles'
import { useDisclosure } from '@mantine/hooks';
import { individualSchema } from '../authentication/RegisterIndividualSchema'; 
import { IndividualFormData } from '../types';
import { useIndividualForm } from '../hooks/useIndividualForm';
import { useAuth } from '@shared/contexts/AuthContext';
import { useState } from 'react';
import styled from 'styled-components';

interface ErrorResponse {
  code: string;
  message: string;
  field?: string; // Optional for 422, not present in 500
}



const IndividualForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<IndividualFormData>({
    resolver: yupResolver(individualSchema),
  });

  const [visible, { toggle }] = useDisclosure(false);
  const { onSubmit, isLoading } = useIndividualForm();
  const { checkAuth } = useAuth();
  const [notification, setNotification] = useState<{ message: string; status: number } | null>(null);

  const handleSubmitForm = async (data: IndividualFormData) => {
    try {
      await onSubmit(data);
      await checkAuth(); // Verify auth status after registration
      setNotification(null); // Clear any previous notifications
    } catch (error: any) {
      const status = error.response?.status;
      const errorData: ErrorResponse = error.response?.data;

      if (status === 422 && errorData?.message) {
        setNotification({
          message: errorData.message, // e.g., "Email already exists"
          status: 422,
        });
      } else if (status === 500 && errorData?.message) {
        setNotification({
          message: errorData.message, // e.g., "Internal server error"
          status: 500,
        });
      } else {
        setNotification({
          message: 'An unexpected error occurred. Please try again.',
          status: status || 0,
        });
      }
    }
  };

  return (
    <Stack style={{ position: 'relative' }}>
      {notification && (
        <NotificationContainer>
          <NotificationWrapper status={notification.status}>
            <Notification
              title={notification.status === 422 ? 'Validation Error' : 'Server Error'}
              onClose={() => setNotification(null)}
              withCloseButton
            >
              {notification.message}
            </Notification>
          </NotificationWrapper>
        </NotificationContainer>
      )}
      <form onSubmit={handleSubmit(handleSubmitForm)}>
            <InputWrapper>
                <Input placeholder="FullName" size="md" {...register('name')} disabled={isLoading} autoComplete="name" />
                {errors.name && <p>{errors.name.message}</p>}
            </InputWrapper>
            <InputWrapper>
                <Input placeholder="Username" size="md" {...register('username')} disabled={isLoading} autoComplete="username" />
                {errors.username && <p>{errors.username.message}</p>}
            </InputWrapper>

            <InputWrapper>
                <Input placeholder="Email" size="md" {...register('email')} disabled={isLoading} autoComplete="email" />
                {errors.email && <p>{errors.email.message}</p>}
            </InputWrapper>

            <PasswordWrapper>
                <PasswordInput placeholder="Password" visible={visible}
                    onVisibilityChange={toggle} size="md"
                    {...register('password')} disabled={isLoading} autoComplete="new-password" />
                {errors.password && <p>{errors.password.message}</p>}
            </PasswordWrapper>

            <CustomRadio>
                <input type="checkbox" id="individual-agreement" {...register('agreement')} disabled={isLoading} />
                <label htmlFor="individual-agreement"
                    style={{ cursor: isLoading ? 'not-allowed' : 'pointer', opacity: isLoading ? 0.7 : 1 }}
                >
                    I have read the user agreement
                </label>
            </CustomRadio>
            {errors.agreement && (
                <p style={{ paddingLeft: "1rem", fontSize: ".8rem", margin: "0", color: "red" }}>
                    {errors.agreement.message}
                </p>
            )}

            <StyledButton type="submit" disabled={isLoading} >
                {isLoading ? <Loader size="sm" color="green" /> : 'Register'}
            </StyledButton>
        </form>
    </Stack>
  );
};

export default IndividualForm;






// import { useForm } from 'react-hook-form';
// import { yupResolver } from '@hookform/resolvers/yup';
// import { Input, PasswordInput, Loader } from '@mantine/core';
// import { InputWrapper, PasswordWrapper, CustomRadio, StyledButton } from '@shared/styles/Register';
// import { useDisclosure } from '@mantine/hooks';
// import { individualSchema } from '@features/authentications/RegisterValidation/RegisterIndividualSchema';
// import { IndividualFormData } from '@shared/types/validation/types';
// import { useIndividualForm } from '@features/hooks/useIndividualForm';
// import { useAuth } from '@shared/contexts/AuthContext';


// const IndividualForm = () => {
//     const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<IndividualFormData>({
//         resolver: yupResolver(individualSchema),
//     });

//     const [visible, { toggle }] = useDisclosure(false);
//     const { onSubmit, isLoading } = useIndividualForm();
//     const { checkAuth } = useAuth();

//     return (
//         <form onSubmit={handleSubmit(async (data) => {
//             await onSubmit(data);
//             await checkAuth(); // Verify auth status after registration
//         })}>
//             <InputWrapper>
//                 <Input placeholder="FullName" size="md" {...register('name')} disabled={isLoading} autoComplete="name" />
//                 {errors.name && <p>{errors.name.message}</p>}
//             </InputWrapper>
//             <InputWrapper>
//                 <Input placeholder="Username" size="md" {...register('username')} disabled={isLoading} autoComplete="username" />
//                 {errors.username && <p>{errors.username.message}</p>}
//             </InputWrapper>

//             <InputWrapper>
//                 <Input placeholder="Email" size="md" {...register('email')} disabled={isLoading} autoComplete="email" />
//                 {errors.email && <p>{errors.email.message}</p>}
//             </InputWrapper>

//             <PasswordWrapper>
//                 <PasswordInput placeholder="Password" visible={visible}
//                     onVisibilityChange={toggle} size="md"
//                     {...register('password')} disabled={isLoading} autoComplete="new-password" />
//                 {errors.password && <p>{errors.password.message}</p>}
//             </PasswordWrapper>

//             <CustomRadio>
//                 <input type="checkbox" id="individual-agreement" {...register('agreement')} disabled={isLoading} />
//                 <label htmlFor="individual-agreement"
//                     style={{ cursor: isLoading ? 'not-allowed' : 'pointer', opacity: isLoading ? 0.7 : 1 }}
//                 >
//                     I have read the user agreement
//                 </label>
//             </CustomRadio>
//             {errors.agreement && (
//                 <p style={{ paddingLeft: "1rem", fontSize: ".8rem", margin: "0", color: "red" }}>
//                     {errors.agreement.message}
//                 </p>
//             )}

//             <StyledButton type="submit" disabled={isLoading} >
//                 {isLoading ? <Loader size="sm" color="green" /> : 'Register'}
//             </StyledButton>
//         </form>
//     );
// };

// export default IndividualForm;
    //   <form onSubmit={handleSubmit(handleSubmitForm)}>
    //     <InputWrapper>
    //       <Input
    //         placeholder="FullName"
    //         size="md"
    //         {...register('name')}
    //         disabled={isLoading}
    //         autoComplete="name"
    //       />
    //       {errors.name && <p>{errors.name.message}</p>}
    //     </InputWrapper>
    //     <InputWrapper>
    //       <Input
    //         placeholder="Username"
    //         size="md"
    //         {...register('username')}
    //         disabled={isLoading}
    //         autoComplete="username"
    //       />
    //       {errors.username && <p>{errors.username.message}</p>}
    //     </InputWrapper>
    //     <InputWrapper>
    //       <Input
    //         placeholder="Email"
    //         size="md"
    //         {...register('email')}
    //         disabled={isLoading}
    //         autoComplete="email"
    //       />
    //       {errors.email && <p>{errors.email.message}</p>}
    //     </InputWrapper>
    //     <PasswordWrapper>
    //       <PasswordInput
    //         placeholder="Password"
    //         visible={visible}
    //         onVisibilityChange={toggle}
    //         size="md"
    //         {...register('password')}
    //         disabled={isLoading}
    //         autoComplete="new-password"
    //       />
    //       {errors.password && <p>{errors.password.message}</p>}
    //     </PasswordWrapper>
    //     <CustomRadio>
    //       <input
    //         type="checkbox"
    //         id="individual-agreement"
    //         {...register('agreement')}
    //         disabled={isLoading}
    //       />
    //       <label
    //         htmlFor="individual-agreement"
    //         style={{ cursor: isLoading ? 'not-allowed' : 'pointer', opacity: isLoading ? 0.7 : 1 }}
    //       >
    //         I have read the user agreement
    //       </label>
    //     </CustomRadio>
    //     {errors.agreement && (
    //       <p style={{ paddingLeft: '1rem', fontSize: '.8rem', margin: '0', color: 'red' }}>
    //         {errors.agreement.message}
    //       </p>
    //     )}
    //     <StyledButton type="submit" disabled={isLoading}>
    //       {isLoading ? <Loader size="sm" color="green" /> : 'Register'}
    //     </StyledButton>
    //   </form>