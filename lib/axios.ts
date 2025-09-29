import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

// Types for API responses
export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message: string;
  status: number;
}

export interface ApiError {
  success: false;
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

// Create axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Get token from localStorage or zustand store
    const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log request in development
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.log('🚀 API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        data: config.data,
        headers: config.headers,
      });
    }

    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => {
    // Log response in development
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.log('✅ API Response:', {
        status: response.status,
        data: response.data,
        url: response.config.url,
      });
    }

    return response;
  },
  (error) => {
    const { response, request, message } = error;

    // Log error in development
    if (process.env.NODE_ENV === 'development') {
      console.error('❌ API Error:', {
        message,
        status: response?.status,
        data: response?.data,
        url: request?.responseURL || error.config?.url,
      });
    }

    // Handle different error types
    if (response) {
      // Server responded with error status
      const errorData: ApiError = {
        success: false,
        message: response.data?.message || 'Có lỗi xảy ra',
        status: response.status,
        errors: response.data?.errors,
      };

      // Handle specific status codes
      switch (response.status) {
        case 401:
          // Unauthorized - redirect to login
          if (typeof window !== 'undefined') {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            // You can use router.push('/login') here
            window.location.href = '/login';
          }
          break;
        case 403:
          errorData.message = 'Bạn không có quyền truy cập';
          break;
        case 404:
          errorData.message = 'Không tìm thấy tài nguyên';
          break;
        case 422:
          errorData.message = 'Dữ liệu không hợp lệ';
          break;
        case 500:
          errorData.message = 'Lỗi server nội bộ';
          break;
        default:
          errorData.message = response.data?.message || 'Có lỗi xảy ra';
      }

      return Promise.reject(errorData);
    } else if (request) {
      // Network error
      return Promise.reject({
        success: false,
        message: 'Lỗi kết nối mạng',
        status: 0,
      });
    } else {
      // Something else happened
      return Promise.reject({
        success: false,
        message: message || 'Có lỗi xảy ra',
        status: 0,
      });
    }
  }
);

// Helper function to handle API responses
export const handleApiResponse = <T>(response: AxiosResponse): ApiResponse<T> => {
  return {
    success: true,
    data: response.data,
    message: 'Success',
    status: response.status,
  };
};

export default axiosInstance;
