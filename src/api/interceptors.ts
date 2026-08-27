import type { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';

const TOKEN_KEY = 'access_token';

function isPublicAuthRequest(url?: string): boolean {
  if (!url) {
    return false;
  }

  return url.includes('auth/login') || url.includes('users/register');
}

export function attachInterceptors(instance: AxiosInstance): void {
  instance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  instance.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      const status = error.response?.status;
      const requestUrl = error.config?.url;

      // Failed login/register 401 must stay on the form; session 401 goes to /login.
      if (status === 401 && !isPublicAuthRequest(requestUrl)) {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem('user');
        window.location.assign('/login');
      }

      return Promise.reject(error);
    },
  );
}
