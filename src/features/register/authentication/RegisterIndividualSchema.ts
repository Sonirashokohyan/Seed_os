import * as yup from 'yup';

export const individualSchema = yup.object().shape({
    name: yup.string().required('name is required'),
    username: yup.string().required('Username is required'),
    email: yup.string().email('Invalid email').required('Email is required'),
    password: yup.string().min(8, 'Minimum length is 8 characters').required('Password is required'),
    agreement: yup.boolean().oneOf([true], 'You must accept the agreement').required(),
});
