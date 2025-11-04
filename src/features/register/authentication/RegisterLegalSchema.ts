import * as yup from 'yup';

export const legalSchema = yup.object().shape({
    fullName: yup.string().required('Full name is required'),
    email: yup.string().email('Invalid email format').required('Email is required'),
    organization: yup.string().required('Organization name is required'),
    inn: yup.string().matches(/^\d{10}$/, 'INN must contain 10 digits').required('INN is required'),
    password: yup.string().min(8, 'Minimum length is 8 characters').required('Password is required'),
    agreement: yup.boolean().oneOf([true], 'You must accept the agreement').required(),
});
