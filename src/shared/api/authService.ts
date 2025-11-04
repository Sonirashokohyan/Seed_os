

import qs from 'qs';
import { axiosInstance, axiosFormInstance, clearAuthTokens } from './axiosInstance';
import { showNotification } from '@mantine/notifications';
import { clearProfile, fetchAndSaveProfile } from '@features/profile/profileSlice';
import { useDispatch } from 'react-redux';

interface AuthTokens {
  access_token: string;
  expires_in: number;
  refresh_token: string;
  token_type?: string;
}

interface ApiError {
  code?: string;
  field?: string;
  message?: string;
  errors?: Record<string, string[]>;
}

interface LoginData {
  username: string;
  password: string;
}

interface IndividualSignupData {
  username: string;
  email: string;
  name: string;
  password: string;
}

interface LegalSignupData {
  username: string;
  email: string;
  org_name: string;
  inn: string;
  password: string;
}


interface ProfileData {
  username: string;
  email: string;
  name?: string;
  phone?: string;
  org_name?: string;
  inn?: string;
  language?: string;
  last_password_update?: string;
  avatar?: string;
  notifications?: boolean;
}

interface AvatarResponse {
  download_url: string;
}

const handleApiError = (error: any): ApiError => {
  if (error.response) {
    if (error.response.status === 422) {
      return {
        code: 'validation_error',
        ...error.response.data,
      };
    }

    if (error.response.status === 500) {
      return {
        code: error.response.data?.code || 'server_error',
        message: error.response.data?.message || 'Internal server error',
      };
    }
    if (error.response.status === 400) {
      return {
        code: error.response.data?.code || 'bad_request',
        message: error.response.data?.message || 'Invalid request',
      };
    }

    if (error.response.status === 409) {
      return {
        code: error.response.data?.code || 'conflict',
        message: error.response.data?.message || 'Conflict with existing resource',
      };
    }

    if (error.response.status === 401) {
      return {
        code: error.response.data?.code || 'invalid_password',
        message: error.response.data?.message || 'The password you entered is incorrect',
      };
    }

    if (error.response.status === 403) {
      return {
        code: error.response.data?.code || 'unauthorized',
        message: error.response.data?.message || 'You are not authorized to perform this action',
      };
    }

    return {
      code: `http_${error.response.status}`,
      message: error.response.data?.message || 'Request failed',
      ...error.response.data,
    };
  }

  return {
    code: 'network_error',
    message: 'Network error - please check your connection',
  };
};

export const loginUser = async (data: LoginData): Promise<AuthTokens> => {
  try {
    const response = await axiosFormInstance.post<AuthTokens>(
      '/auth/sign_in',
      qs.stringify({
        username: data.username,
        password: data.password,
      })
    );

    localStorage.setItem('access_token', response.data.access_token);
    localStorage.setItem('refresh_token', response.data.refresh_token || '');


    return response.data;
  } catch (error) {
    const apiError = handleApiError(error);
    showNotification({
      title: 'Login Failed',
      message: apiError.message || 'Invalid credentials',
      color: 'red',
    });
    throw apiError;
  }
};

export const refreshToken = async (refreshToken: string): Promise<AuthTokens> => {
  try {
    const response = await axiosInstance.post<AuthTokens>('/auth/refresh', {
      refresh_token: refreshToken,
    });

    localStorage.setItem('access_token', response.data.access_token);
    localStorage.setItem('refresh_token', response.data.refresh_token || '');

    return response.data;
  } catch (error) {
    clearAuthTokens();
    throw handleApiError(error);
  }
};

export const signupIndividual = async (data: IndividualSignupData): Promise<AuthTokens> => {
  try {
    const response = await axiosInstance.post<AuthTokens>('/auth/sign_up/individual', {
      username: data.username,
      email: data.email,
      name: data.name,
      password: data.password,
    });

    localStorage.setItem('access_token', response.data.access_token);
    localStorage.setItem('refresh_token', response.data.refresh_token || '');

    return response.data;
  } catch (error) {
    const apiError = handleApiError(error);
    showNotification({
      title: 'Registration Failed',
      message: apiError.message || 'Registration error',
      color: 'red',
    });
    throw apiError;
  }
};

export const signupLegalEntity = async (data: LegalSignupData): Promise<AuthTokens> => {
  try {
    const response = await axiosInstance.post<AuthTokens>('/auth/sign_up/corporation', {
      username: data.username,
      email: data.email,
      org_name: data.org_name,
      inn: data.inn,
      password: data.password,
    });

    localStorage.setItem('access_token', response.data.access_token);
    localStorage.setItem('refresh_token', response.data.refresh_token || '');

    return response.data;
  } catch (error) {
    const apiError = handleApiError(error);
    showNotification({
      title: 'Registration Failed',
      message: apiError.message || 'Registration error',
      color: 'red',
    });
    throw apiError;
  }
};

export const logout = (): void => {
  clearAuthTokens();

};

export const getUserProfile = async (): Promise<ProfileData> => {
  try {
    const response = await axiosInstance.get<ProfileData>('/profile');
    console.log(response)
    return response.data;
  } catch (error) {
    const apiError = handleApiError(error);
    showNotification({
      title: 'Profile fetch failed',
      message: apiError.message || 'Unable to fetch profile data',
      color: 'red',
    });
    throw apiError;
  }
};

export const updateProfileField = async (field: string, value: string | boolean): Promise<void> => {
  try {
    await axiosInstance.patch('/profile', { [field]: value });
    console.log(field, value)
  } catch (error) {
    const apiError = handleApiError(error);
    showNotification({
      title: 'Update Failed',
      message: apiError.message || 'Failed to update profile',
      color: 'red',
    });
    throw apiError;
  }
};

export const getProfileAvatar = async (): Promise<AvatarResponse[]> => {
  try {
    const response = await axiosInstance.get<AvatarResponse[]>('/profile/avatar');
    return response.data;
  } catch (error) {
    const apiError = handleApiError(error);
    showNotification({
      title: 'Avatar fetch failed',
      message: apiError.message || 'Unable to fetch avatar',
      color: 'red',
    });
    throw apiError;
  }
};

// In your authService.ts
export const updateProfileAvatar = async (file: File): Promise<AvatarResponse> => {
  try {
    const formData = new FormData();
    formData.append('avatar', file);

    const response = await axiosFormInstance.post<AvatarResponse>('/profile/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};

export const changePassword = async (oldPassword: string, newPassword: string): Promise<void> => {
  try {
    await axiosInstance.patch('/profile/password', {
      old_password: oldPassword,
      new_password: newPassword,
    });
  } catch (error: any) {
    throw handleApiError(error);
  }
};

export const deleteUser = async (password: string): Promise<void> => {
  try {
    await axiosInstance.delete('/profile', {
      data: { password },
    });
    clearAuthTokens();
  } catch (error: any) {
    throw handleApiError(error);
  }
};