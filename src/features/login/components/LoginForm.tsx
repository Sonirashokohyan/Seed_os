import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Input, PasswordInput, Alert, Loader } from '@mantine/core';
import { InputWrapper, PasswordWrapper, CustomRadio, StyledButton, CardRegister, FormTitle,  LoginText , AgreementErrStyle, LabelStyle, RadioDiv } from '../styles'
import { useDisclosure } from '@mantine/hooks';
import * as yup from 'yup';
import { useLoginForm } from '../hooks/useLoginForm';
import { useNavigate, useLocation } from 'react-router-dom'; // Added useLocation
import { loginSchema } from '../authentication/LoginSchema';
import { useAuth } from '@shared/contexts/AuthContext'; // Added useAuth
import { useEffect } from 'react';

type LoginFormData = yup.InferType<typeof loginSchema>;

const LoginForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
        resolver: yupResolver(loginSchema),
    });

    const { onSubmit, isLoading, error } = useLoginForm();
    const [visible, { toggle }] = useDisclosure(false);
    const navigate = useNavigate();
    const location = useLocation(); // For redirecting back after login
    const { isAuthenticated } = useAuth(); // Check auth state

    const handleSignupRedirect = () => {
        navigate('/signup');
    };

    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            const from = location.state?.from?.pathname || '/';
            navigate(from, { replace: true });
        }
    }, [isAuthenticated, navigate, location]);

    return (
        <CardRegister>
            <FormTitle>Login</FormTitle>

            {error && (
                <Alert color="red" mb="md" title="Error">
                    {error}
                </Alert>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
                <InputWrapper>
                    <Input placeholder="Username" size="md" {...register('username')} error={errors.username?.message} disabled={isLoading}
                        autoComplete="username"
                    />
                    {errors.username && <p>{errors.username.message}</p>}
                </InputWrapper>

                <PasswordWrapper>
                    <PasswordInput placeholder="Password" visible={visible} onVisibilityChange={toggle}  size="md"
                        {...register('password')} disabled={isLoading} autoComplete="current-password"
                    />
                    {errors.password && <p>{errors.password.message}</p>}
                </PasswordWrapper>

                <CustomRadio>
                    <RadioDiv>
                        <input type="checkbox" id="login-agreement" {...register('agreement')} disabled={isLoading} />
                        <LabelStyle htmlFor="login-agreement" isLoading={isLoading}>
                            I have read the user agreement
                        </LabelStyle>
                    </RadioDiv>
                </CustomRadio>
                {errors.agreement && (
                    <AgreementErrStyle>
                        {errors.agreement.message}
                    </AgreementErrStyle>
                )}

                <StyledButton type="submit" disabled={isLoading} >
                    {isLoading ? <Loader size="sm" color="green" /> : 'Login'}
                </StyledButton>
            </form>

            <LoginText>
                Don't have an account?{' '}
                <span
                    onClick={isLoading ? undefined : handleSignupRedirect}
                    style={{ cursor: isLoading ? "not-allowed" : "pointer", color: '#228be6', fontWeight: 500 }}
                >
                    Register
                </span>
            </LoginText>
        </CardRegister>
    );
};

export default LoginForm;