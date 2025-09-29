import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

// Types cho App state
interface AppState {
  // UI state
  isLoading: boolean;
  isSidebarOpen: boolean;
  theme: 'light' | 'dark';

  // Toast notifications
  notifications: Array<{
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    title: string;
    message: string;
    timestamp: number;
  }>;

  // Actions
  setLoading: (loading: boolean) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  addNotification: (notification: Omit<AppState['notifications'][0], 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
}

// App Store
export const useAppStore = create<AppState>()(
  devtools(
    (set, get) => ({
      // Initial state
      isLoading: false,
      isSidebarOpen: true,
      theme: 'light',
      notifications: [],

      // Actions
      setLoading: (isLoading) => set(() => ({ isLoading }), false, 'app/setLoading'),

      toggleSidebar: () =>
        set((state) => ({ isSidebarOpen: !state.isSidebarOpen }), false, 'app/toggleSidebar'),

      setSidebarOpen: (isSidebarOpen) =>
        set(() => ({ isSidebarOpen }), false, 'app/setSidebarOpen'),

      setTheme: (theme) => set(() => ({ theme }), false, 'app/setTheme'),

      addNotification: (notification) => {
        const newNotification = {
          ...notification,
          id: Date.now().toString() + Math.random().toString(36).substring(2),
          timestamp: Date.now(),
        };

        set(
          (state) => ({
            notifications: [newNotification, ...state.notifications],
          }),
          false,
          'app/addNotification'
        );

        // Auto remove after 5 seconds
        setTimeout(() => {
          get().removeNotification(newNotification.id);
        }, 5000);
      },

      removeNotification: (id) =>
        set(
          (state) => ({
            notifications: state.notifications.filter((n) => n.id !== id),
          }),
          false,
          'app/removeNotification'
        ),

      clearNotifications: () => set(() => ({ notifications: [] }), false, 'app/clearNotifications'),
    }),
    {
      name: 'app-store',
    }
  )
);
