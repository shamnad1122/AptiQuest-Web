import { apiCall } from '@/api/api-client';
import type { LoginRequest, LoginResponse, RegisterRequest, User } from '@/shared/types/auth.types';

export const loginRequest = async (payload: LoginRequest): Promise<LoginResponse> => {
  const response = await apiCall<LoginResponse>({ method: 'POST', data: payload }, 'login');
  return response.data;
};

export const registerRequest = async (payload: RegisterRequest): Promise<User> => {
  const response = await apiCall<User>({ method: 'POST', data: payload }, 'register');
  return response.data;
};
