import { apiCall } from '@/api/api-client';
import type { User } from '@/shared/types/auth.types';

export const getCurrentUser = async (): Promise<User> => {
  const response = await apiCall<User>({ method: 'GET' }, 'me');
  return response.data;
};
