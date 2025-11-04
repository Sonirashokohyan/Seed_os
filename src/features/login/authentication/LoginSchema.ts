import * as yup from 'yup';

export const loginSchema = yup.object().shape({
    username: yup.string()
        .min(3, 'Username must be at least 3 characters long')
        .required('This field is required'),
    password: yup.string()
        .min(8, 'Password must be at least 8 characters long')
        .required('This field is required'),
    agreement: yup.boolean()
        .oneOf([true], 'You must accept the user agreement')
        .required()
});