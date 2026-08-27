import { environment } from '@/environments';

export const API_BASE_URL = environment.apiUrl;

// Paths must not start with "/" so Axios keeps the `/api` base path.
export const End_Points: Record<
  string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  string | ((...args: any[]) => string)
> = {
  login: 'auth/login',
  register: 'users/register',
  me: 'users/me',
};
