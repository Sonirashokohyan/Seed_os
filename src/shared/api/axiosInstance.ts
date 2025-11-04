// @shared/api/axiosInstance.ts
import axios from "axios";
import { refreshToken } from "./authService";
import { showNotification } from "@mantine/notifications";

const API_BASE_URL = "https://lk.melioration.space/api/v1";

// Main axios instance for JSON data
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Special instance for form-urlencoded data (used for login)
const axiosFormInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/x-www-form-urlencoded",
  },
});

// Request interceptor to add auth token
const addAuthToken = (config: any) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

// Response interceptor to handle token refresh
const handleTokenRefresh = async (error: any) => {
  const originalRequest = error.config;
  
  if (error.response?.status === 401 && !originalRequest._retry) {
    originalRequest._retry = true;
    
    try {
      const refreshTokenValue = localStorage.getItem("refresh_token");
      if (!refreshTokenValue) throw new Error("No refresh token available");
      
      const { access_token, refresh_token } = await refreshToken(refreshTokenValue);
      
      localStorage.setItem("access_token", access_token);
      localStorage.setItem("refresh_token", refresh_token || "");
      
      originalRequest.headers.Authorization = `Bearer ${access_token}`;
      return axiosInstance(originalRequest);
    } catch (refreshError) {
      clearAuthTokens();
      window.location.href = "/login";
      return Promise.reject(refreshError);
    }
  }
  
  return Promise.reject(error);
};

// Add interceptors to both instances
[axiosInstance, axiosFormInstance].forEach((instance) => {
  instance.interceptors.request.use(addAuthToken, (error) => Promise.reject(error));
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (!error.response) {
        showNotification({
          title: "Network Error",
          message: "Please check your internet connection",
          color: "red",
        });
      }
      return handleTokenRefresh(error);
    }
  );
});

 const clearAuthTokens = () => {
  
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
};

export { axiosInstance, axiosFormInstance , clearAuthTokens};