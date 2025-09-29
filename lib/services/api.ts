import axiosInstance, { ApiResponse, handleApiResponse } from '@/lib/axios';
import { User } from '@/lib/stores/auth-store';

// Types cho API responses
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

export interface Album {
  userId: number;
  id: number;
  title: string;
}

export interface Photo {
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

// User API services
export const userService = {
  // Lấy danh sách users
  getUsers: async (): Promise<ApiResponse<User[]>> => {
    const response = await axiosInstance.get<User[]>('/users');
    return handleApiResponse<User[]>(response);
  },

  // Lấy user theo ID
  getUserById: async (id: number): Promise<ApiResponse<User>> => {
    const response = await axiosInstance.get<User>(`/users/${id}`);
    return handleApiResponse<User>(response);
  },

  // Tạo user mới
  createUser: async (userData: Omit<User, 'id'>): Promise<ApiResponse<User>> => {
    const response = await axiosInstance.post<User>('/users', userData);
    return handleApiResponse<User>(response);
  },

  // Cập nhật user
  updateUser: async (id: number, userData: Partial<User>): Promise<ApiResponse<User>> => {
    const response = await axiosInstance.put<User>(`/users/${id}`, userData);
    return handleApiResponse<User>(response);
  },

  // Xóa user
  deleteUser: async (id: number): Promise<ApiResponse<void>> => {
    const response = await axiosInstance.delete(`/users/${id}`);
    return handleApiResponse<void>(response);
  },
};

// Post API services
export const postService = {
  // Lấy danh sách posts
  getPosts: async (params?: { userId?: number }): Promise<ApiResponse<Post[]>> => {
    const response = await axiosInstance.get<Post[]>('/posts', { params });
    return handleApiResponse<Post[]>(response);
  },

  // Lấy post theo ID
  getPostById: async (id: number): Promise<ApiResponse<Post>> => {
    const response = await axiosInstance.get<Post>(`/posts/${id}`);
    return handleApiResponse<Post>(response);
  },

  // Tạo post mới
  createPost: async (postData: Omit<Post, 'id'>): Promise<ApiResponse<Post>> => {
    const response = await axiosInstance.post<Post>('/posts', postData);
    return handleApiResponse<Post>(response);
  },

  // Cập nhật post
  updatePost: async (id: number, postData: Partial<Post>): Promise<ApiResponse<Post>> => {
    const response = await axiosInstance.put<Post>(`/posts/${id}`, postData);
    return handleApiResponse<Post>(response);
  },

  // Xóa post
  deletePost: async (id: number): Promise<ApiResponse<void>> => {
    const response = await axiosInstance.delete(`/posts/${id}`);
    return handleApiResponse<void>(response);
  },
};

// Comment API services
export const commentService = {
  // Lấy comments của post
  getCommentsByPostId: async (postId: number): Promise<ApiResponse<Comment[]>> => {
    const response = await axiosInstance.get<Comment[]>(`/posts/${postId}/comments`);
    return handleApiResponse<Comment[]>(response);
  },

  // Lấy tất cả comments
  getAllComments: async (params?: { postId?: number }): Promise<ApiResponse<Comment[]>> => {
    const response = await axiosInstance.get<Comment[]>('/comments', {
      params,
    });
    return handleApiResponse<Comment[]>(response);
  },

  // Lấy comment theo ID
  getCommentById: async (id: number): Promise<ApiResponse<Comment>> => {
    const response = await axiosInstance.get<Comment>(`/comments/${id}`);
    return handleApiResponse<Comment>(response);
  },

  // Tạo comment mới
  createComment: async (commentData: Omit<Comment, 'id'>): Promise<ApiResponse<Comment>> => {
    const response = await axiosInstance.post<Comment>('/comments', commentData);
    return handleApiResponse<Comment>(response);
  },

  // Cập nhật comment
  updateComment: async (
    id: number,
    commentData: Partial<Comment>
  ): Promise<ApiResponse<Comment>> => {
    const response = await axiosInstance.put<Comment>(`/comments/${id}`, commentData);
    return handleApiResponse<Comment>(response);
  },

  // Xóa comment
  deleteComment: async (id: number): Promise<ApiResponse<void>> => {
    const response = await axiosInstance.delete(`/comments/${id}`);
    return handleApiResponse<void>(response);
  },
};

// Album API services
export const albumService = {
  // Lấy danh sách albums
  getAlbums: async (params?: { userId?: number }): Promise<ApiResponse<Album[]>> => {
    const response = await axiosInstance.get<Album[]>('/albums', { params });
    return handleApiResponse<Album[]>(response);
  },

  // Lấy album theo ID
  getAlbumById: async (id: number): Promise<ApiResponse<Album>> => {
    const response = await axiosInstance.get<Album>(`/albums/${id}`);
    return handleApiResponse<Album>(response);
  },

  // Lấy photos của album
  getPhotosByAlbumId: async (albumId: number): Promise<ApiResponse<Photo[]>> => {
    const response = await axiosInstance.get<Photo[]>(`/albums/${albumId}/photos`);
    return handleApiResponse<Photo[]>(response);
  },
};

// Todo API services
export const todoService = {
  // Lấy danh sách todos
  getTodos: async (params?: { userId?: number }): Promise<ApiResponse<Todo[]>> => {
    const response = await axiosInstance.get<Todo[]>('/todos', { params });
    return handleApiResponse<Todo[]>(response);
  },

  // Lấy todo theo ID
  getTodoById: async (id: number): Promise<ApiResponse<Todo>> => {
    const response = await axiosInstance.get<Todo>(`/todos/${id}`);
    return handleApiResponse<Todo>(response);
  },

  // Tạo todo mới
  createTodo: async (todoData: Omit<Todo, 'id'>): Promise<ApiResponse<Todo>> => {
    const response = await axiosInstance.post<Todo>('/todos', todoData);
    return handleApiResponse<Todo>(response);
  },

  // Cập nhật todo
  updateTodo: async (id: number, todoData: Partial<Todo>): Promise<ApiResponse<Todo>> => {
    const response = await axiosInstance.put<Todo>(`/todos/${id}`, todoData);
    return handleApiResponse<Todo>(response);
  },

  // Toggle todo completed
  toggleTodoCompleted: async (id: number): Promise<ApiResponse<Todo>> => {
    // Lấy todo hiện tại trước
    const currentTodo = await todoService.getTodoById(id);
    // Toggle completed status
    const response = await axiosInstance.put<Todo>(`/todos/${id}`, {
      completed: !currentTodo.data.completed,
    });
    return handleApiResponse<Todo>(response);
  },

  // Xóa todo
  deleteTodo: async (id: number): Promise<ApiResponse<void>> => {
    const response = await axiosInstance.delete(`/todos/${id}`);
    return handleApiResponse<void>(response);
  },
};
