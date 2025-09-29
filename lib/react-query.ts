import { DefaultOptions, QueryClient } from '@tanstack/react-query';

// Default options cho tất cả queries
const queryConfig: DefaultOptions = {
  queries: {
    // Thời gian cache data (5 phút)
    staleTime: 5 * 60 * 1000,
    // Thời gian giữ data trong cache khi không sử dụng (10 phút)
    gcTime: 10 * 60 * 1000,
    // Retry lại khi fail
    retry: 3,
    // Retry delay
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    // Refetch khi window focus
    refetchOnWindowFocus: false,
    // Refetch khi reconnect
    refetchOnReconnect: 'always',
  },
  mutations: {
    // Retry mutations khi fail
    retry: 1,
  },
};

// Tạo QueryClient instance
export const queryClient = new QueryClient({
  defaultOptions: queryConfig,
});

// Query keys factory - giúp quản lý cache keys một cách nhất quán
export const queryKeys = {
  // Users
  users: {
    all: ['users'] as const,
    lists: () => [...queryKeys.users.all, 'list'] as const,
    list: (filters: Record<string, unknown>) => [...queryKeys.users.lists(), { filters }] as const,
    details: () => [...queryKeys.users.all, 'detail'] as const,
    detail: (id: string | number) => [...queryKeys.users.details(), id] as const,
  },
  // Posts
  posts: {
    all: ['posts'] as const,
    lists: () => [...queryKeys.posts.all, 'list'] as const,
    list: (filters: Record<string, unknown>) => [...queryKeys.posts.lists(), { filters }] as const,
    details: () => [...queryKeys.posts.all, 'detail'] as const,
    detail: (id: string | number) => [...queryKeys.posts.details(), id] as const,
  },
  // Comments
  comments: {
    all: ['comments'] as const,
    lists: () => [...queryKeys.comments.all, 'list'] as const,
    list: (postId: string | number) => [...queryKeys.comments.lists(), { postId }] as const,
  },
} as const;
