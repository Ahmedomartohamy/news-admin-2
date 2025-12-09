import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import apiClient, { setAccessToken, getAccessToken } from './client';
import { ApiResponse, User } from '../types';
import { QUERY_KEYS } from '../utils/constants';
import { useAuthStore } from '../store/authStore';

interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

interface UpdateProfileRequest {
  name?: string;
  bio?: string;
  profileImage?: string;
  avatarUrl?: string;
}

interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export const useLogin = () => {
  const { setUser } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: LoginRequest) => {
      const response = await apiClient.post<ApiResponse<LoginResponse>>('/auth/login', data);
      return response.data.data;
    },
    onSuccess: (data: LoginResponse) => {
      setAccessToken(data.accessToken);
      setUser(data.user);
      // Store token in localStorage for persistence
      localStorage.setItem('accessToken', data.accessToken);
      if (data.refreshToken) {
        localStorage.setItem('refreshToken', data.refreshToken);
      }
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.AUTH });
    },
  });
};

export const useMe = () => {
  const { setUser, clearAuth } = useAuthStore();

  const query = useQuery({
    queryKey: QUERY_KEYS.AUTH,
    queryFn: async () => {
      // Try to get token from localStorage on initial load
      const storedToken = localStorage.getItem('accessToken');
      if (storedToken && !getAccessToken()) {
        setAccessToken(storedToken);
      }

      const response = await apiClient.get<ApiResponse<User>>('/auth/me');
      return response.data.data;
    },
    retry: false,
    refetchOnWindowFocus: false,
    enabled: !!getAccessToken() || !!localStorage.getItem('accessToken'),
  });

  // Handle success/error with useEffect (React Query v5 pattern)
  useEffect(() => {
    if (query.data) {
      setUser(query.data);
    }
  }, [query.data, setUser]);

  useEffect(() => {
    if (query.error) {
      clearAuth();
      setAccessToken(null);
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
  }, [query.error, clearAuth]);

  return query;
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  const { setUser } = useAuthStore();

  return useMutation({
    mutationFn: async (data: UpdateProfileRequest) => {
      const response = await apiClient.put<ApiResponse<User>>('/auth/me', data);
      return response.data.data;
    },
    onSuccess: (data: User) => {
      setUser(data);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.AUTH });
    },
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: async (data: ChangePasswordRequest) => {
      const response = await apiClient.put<ApiResponse<void>>('/auth/change-password', data);
      return response.data;
    },
  });
};

export const useLogout = () => {
  const { clearAuth } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await apiClient.post('/auth/logout');
    },
    onSuccess: () => {
      setAccessToken(null);
      clearAuth();
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      queryClient.clear();
    },
    onError: () => {
      // Even if logout API fails, clear local state
      setAccessToken(null);
      clearAuth();
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      queryClient.clear();
    },
  });
};

// Initialize token from localStorage on app load
export const initializeAuth = () => {
  const storedToken = localStorage.getItem('accessToken');
  if (storedToken) {
    setAccessToken(storedToken);
  }
};
