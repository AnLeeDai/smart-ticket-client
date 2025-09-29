import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

// Types cho User
export interface User {
  id: number;
  name: string;
  email: string;
  username: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

// Types cho Auth state
interface AuthState {
  // State
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Actions
  setUser: (user: User) => void;
  setTokens: (token: string, refreshToken: string) => void;
  login: (user: User, token: string, refreshToken: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}

// Auth Store
export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        // Initial state
        user: null,
        token: null,
        refreshToken: null,
        isAuthenticated: false,
        isLoading: false,

        // Actions
        setUser: (user) =>
          set(
            () => ({
              user,
            }),
            false,
            'auth/setUser'
          ),

        setTokens: (token, refreshToken) =>
          set(
            () => ({
              token,
              refreshToken,
              isAuthenticated: true,
            }),
            false,
            'auth/setTokens'
          ),

        login: (user, token, refreshToken) =>
          set(
            () => ({
              user,
              token,
              refreshToken,
              isAuthenticated: true,
              isLoading: false,
            }),
            false,
            'auth/login'
          ),

        logout: () =>
          set(
            () => ({
              user: null,
              token: null,
              refreshToken: null,
              isAuthenticated: false,
              isLoading: false,
            }),
            false,
            'auth/logout'
          ),

        setLoading: (isLoading) =>
          set(
            () => ({
              isLoading,
            }),
            false,
            'auth/setLoading'
          ),
      }),
      {
        name: 'auth-storage',
        // Chỉ persist một số field cần thiết
        partialize: (state) => ({
          user: state.user,
          token: state.token,
          refreshToken: state.refreshToken,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    ),
    {
      name: 'auth-store',
    }
  )
);
