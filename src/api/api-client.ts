import axios, { type AxiosError, type AxiosInstance } from 'axios';
import { toast } from 'sonner';
import { API_BASE_URL, End_Points } from '@/api/api-config';
import { attachInterceptors } from '@/api/interceptors';
import { ApiError, type ApiRequestConfig, type ApiResponse } from '@/api/types';

const TOAST_STATUSES = new Set([400, 403, 404, 409, 422, 500]);

let client: AxiosInstance | null = null;

function getClient(): AxiosInstance {
  if (client) {
    return client;
  }

  client = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });

  attachInterceptors(client);
  return client;
}

function resolveUrl(endpointKey?: string, pathParams?: unknown[]): string | undefined {
  if (!endpointKey) {
    return undefined;
  }

  const endpoint = End_Points[endpointKey];
  if (!endpoint) {
    throw new Error(`Unknown endpoint "${endpointKey}"`);
  }

  if (typeof endpoint === 'function') {
    return endpoint(...(pathParams ?? []));
  }

  return endpoint;
}

function extractFastApiDetail(detail: unknown): string | null {
  if (typeof detail === 'string' && detail.trim()) {
    return detail;
  }

  if (Array.isArray(detail)) {
    const parts = detail
      .map((item) => {
        if (typeof item === 'string') {
          return item;
        }
        if (typeof item === 'object' && item !== null && 'msg' in item) {
          const msg = (item as { msg: unknown }).msg;
          return typeof msg === 'string' ? msg : null;
        }
        return null;
      })
      .filter((part): part is string => Boolean(part));

    if (parts.length > 0) {
      return parts.join(', ');
    }
  }

  return null;
}

function extractMessage(data: unknown, fallback: string): string {
  if (typeof data === 'object' && data !== null) {
    if ('detail' in data) {
      const fromDetail = extractFastApiDetail((data as { detail: unknown }).detail);
      if (fromDetail) {
        return fromDetail;
      }
    }

    if ('message' in data) {
      const message = (data as { message: unknown }).message;
      if (typeof message === 'string' && message.trim()) {
        return message;
      }
    }
  }

  return fallback;
}

export async function apiCall<T>(
  config: ApiRequestConfig,
  endpointKey?: string,
  pathParams?: unknown[],
): Promise<ApiResponse<T>> {
  const url = resolveUrl(endpointKey, pathParams) ?? config.url;

  try {
    const response = await getClient().request<T>({ ...config, url });
    return {
      data: response.data,
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    };
  } catch (error) {
    const axiosError = error as AxiosError;
    const status = axiosError.response?.status;
    const statusText = axiosError.response?.statusText;
    const data = axiosError.response?.data;
    const message = extractMessage(data, axiosError.message || 'Request failed');

    if (status && TOAST_STATUSES.has(status)) {
      toast.error(message);
    } else if (!status) {
      toast.error('Unable to reach the server. Check your connection.');
    }

    throw new ApiError(message, status, statusText, data);
  }
}
