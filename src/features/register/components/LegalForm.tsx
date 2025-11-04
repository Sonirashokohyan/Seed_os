import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Input, PasswordInput, Loader } from '@mantine/core';
import { InputWrapper, PasswordWrapper, CustomRadio, StyledButton } from '../styles'
import { useDisclosure } from '@mantine/hooks';
import { LegalFormData } from '../types'; 
import { legalSchema } from '../authentication/RegisterLegalSchema'; 
import { useLegalForm } from '../hooks/useLegalForm';
import { useAuth } from '@shared/contexts/AuthContext';

const LegalForm = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LegalFormData>({
        resolver: yupResolver(legalSchema),
    });

    const [visible, { toggle }] = useDisclosure(false);
    const { onSubmit, isLoading } = useLegalForm();
    const { checkAuth } = useAuth();

    return (
        <form onSubmit={handleSubmit(async (data) => {
            await onSubmit(data);
            await checkAuth(); // Verify auth status after registration
        })}>
            <InputWrapper>
                <Input placeholder="Full Name" size="md"  {...register('fullName')} disabled={isLoading} autoComplete="name" />
                {errors.fullName && <p>{errors.fullName.message}</p>}
            </InputWrapper>

            <InputWrapper>
                <Input placeholder="Email" size="md" {...register('email')} disabled={isLoading} autoComplete="email" />
                {errors.email && <p>{errors.email.message}</p>}
            </InputWrapper>

            <InputWrapper>
                <Input placeholder="Organization Name" size="md" {...register('organization')} disabled={isLoading} autoComplete="organization" />
                {errors.organization && <p>{errors.organization.message}</p>}
            </InputWrapper>

            <InputWrapper>
                <Input placeholder="Tax Identification Number (INN)" size="md" {...register('inn')} disabled={isLoading} />
                {errors.inn && <p>{errors.inn.message}</p>}
            </InputWrapper>

            <PasswordWrapper>
                <PasswordInput placeholder="Password" visible={visible} onVisibilityChange={toggle} size="md" {...register('password')} disabled={isLoading}
                    autoComplete="new-password"
                />
                {errors.password && <p>{errors.password.message}</p>}
            </PasswordWrapper>

            <CustomRadio>
                <input type="checkbox" id="legal-agreement" {...register('agreement')} disabled={isLoading} />
                <label htmlFor="legal-agreement" style={{ cursor: isLoading ? 'not-allowed' : 'pointer', opacity: isLoading ? 0.7 : 1 }} >
                    I have read the user agreement
                </label>
            </CustomRadio>
            {errors.agreement && (
                <p style={{ paddingLeft: "1rem", fontSize: ".8rem", margin: "0", color: "red" }}> {errors.agreement.message} </p>
            )}

            <StyledButton type="submit" disabled={isLoading} >
                {isLoading ? <Loader size="sm" color="green" /> : 'Register'}
            </StyledButton>
        </form>
    );
};

export default LegalForm;