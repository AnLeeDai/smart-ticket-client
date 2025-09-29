import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/lib/react-query';
import { commentService, postService, todoService, userService } from '@/lib/services/api';
import { useAppStore } from '@/lib/stores';
import { User } from '@/lib/stores/auth-store';

// User hooks
export const useUsers = () => {
  return useQuery({
    queryKey: queryKeys.users.lists(),
    queryFn: userService.getUsers,
  });
};

export const useUser = (id: number) => {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: () => userService.getUserById(id),
    enabled: !!id,
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  const { addNotification } = useAppStore();

  return useMutation({
    mutationFn: userService.createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
      addNotification({
        type: 'success',
        title: 'Thành công',
        message: 'Tạo user thành công',
      });
    },
    onError: (error) => {
      addNotification({
        type: 'error',
        title: 'Lỗi',
        message: error.message || 'Có lỗi xảy ra khi tạo user',
      });
    },
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  const { addNotification } = useAppStore();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<User> }) =>
      userService.updateUser(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.users.detail(variables.id),
      });
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
      addNotification({
        type: 'success',
        title: 'Thành công',
        message: 'Cập nhật user thành công',
      });
    },
    onError: (error) => {
      addNotification({
        type: 'error',
        title: 'Lỗi',
        message: error.message || 'Có lỗi xảy ra khi cập nhật user',
      });
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  const { addNotification } = useAppStore();

  return useMutation({
    mutationFn: userService.deleteUser,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: queryKeys.users.detail(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
      addNotification({
        type: 'success',
        title: 'Thành công',
        message: 'Xóa user thành công',
      });
    },
    onError: (error) => {
      addNotification({
        type: 'error',
        title: 'Lỗi',
        message: error.message || 'Có lỗi xảy ra khi xóa user',
      });
    },
  });
};

// Post hooks
export const usePosts = (filters?: { userId?: number }) => {
  return useQuery({
    queryKey: queryKeys.posts.list(filters || {}),
    queryFn: () => postService.getPosts(filters),
  });
};

export const usePost = (id: number) => {
  return useQuery({
    queryKey: queryKeys.posts.detail(id),
    queryFn: () => postService.getPostById(id),
    enabled: !!id,
  });
};

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  const { addNotification } = useAppStore();

  return useMutation({
    mutationFn: postService.createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.lists() });
      addNotification({
        type: 'success',
        title: 'Thành công',
        message: 'Tạo post thành công',
      });
    },
    onError: (error) => {
      addNotification({
        type: 'error',
        title: 'Lỗi',
        message: error.message || 'Có lỗi xảy ra khi tạo post',
      });
    },
  });
};

// Comment hooks
export const useComments = (postId: number) => {
  return useQuery({
    queryKey: queryKeys.comments.list(postId),
    queryFn: () => commentService.getCommentsByPostId(postId),
    enabled: !!postId,
  });
};

export const useCreateComment = () => {
  const queryClient = useQueryClient();
  const { addNotification } = useAppStore();

  return useMutation({
    mutationFn: commentService.createComment,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.comments.list(variables.postId),
      });
      addNotification({
        type: 'success',
        title: 'Thành công',
        message: 'Thêm comment thành công',
      });
    },
    onError: (error) => {
      addNotification({
        type: 'error',
        title: 'Lỗi',
        message: error.message || 'Có lỗi xảy ra khi thêm comment',
      });
    },
  });
};

// Todo hooks
export const useTodos = (filters?: { userId?: number }) => {
  return useQuery({
    queryKey: ['todos', filters],
    queryFn: () => todoService.getTodos(filters),
  });
};

export const useToggleTodo = () => {
  const queryClient = useQueryClient();
  const { addNotification } = useAppStore();

  return useMutation({
    mutationFn: todoService.toggleTodoCompleted,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      addNotification({
        type: 'success',
        title: 'Thành công',
        message: 'Cập nhật todo thành công',
      });
    },
    onError: (error) => {
      addNotification({
        type: 'error',
        title: 'Lỗi',
        message: error.message || 'Có lỗi xảy ra khi cập nhật todo',
      });
    },
  });
};
