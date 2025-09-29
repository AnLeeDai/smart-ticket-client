'use client';

import { useState } from 'react';

import { useComments, useCreateUser, usePost, usePosts, useUser, useUsers } from '@/lib/hooks';
import { useAppStore } from '@/lib/stores';

export default function ApiDemo() {
  const [selectedUserId, setSelectedUserId] = useState<number>(1);
  const [selectedPostId, setSelectedPostId] = useState<number>(1);

  // App state for notifications
  const { notifications, removeNotification } = useAppStore();

  // API hooks
  const { data: usersResponse, isLoading: usersLoading, error: usersError } = useUsers();
  const { data: userResponse, isLoading: userLoading } = useUser(selectedUserId);
  const { data: postsResponse, isLoading: postsLoading } = usePosts();
  const { data: postResponse, isLoading: postLoading } = usePost(selectedPostId);
  const { data: commentsResponse, isLoading: commentsLoading } = useComments(selectedPostId);

  // Mutations
  const createUserMutation = useCreateUser();

  const handleCreateUser = () => {
    createUserMutation.mutate({
      name: 'New User',
      username: 'newuser',
      email: 'newuser@example.com',
      phone: '123-456-7890',
      website: 'example.com',
      address: {
        street: 'Main St',
        suite: 'Apt 1',
        city: 'City',
        zipcode: '12345',
        geo: { lat: '0', lng: '0' },
      },
      company: {
        name: 'Company',
        catchPhrase: 'Phrase',
        bs: 'Business',
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            API Demo - Zustand + React Query + Axios
          </h1>
          <p className="mt-2 text-gray-600">
            Demo tích hợp Zustand, React Query và Axios với JSONPlaceholder API
          </p>
        </div>

        {/* Notifications */}
        {notifications.length > 0 && (
          <div className="fixed top-4 right-4 z-50 space-y-2">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`max-w-sm rounded-lg p-4 shadow-lg ${notification.type === 'success' ? 'bg-green-500' : ''} ${notification.type === 'error' ? 'bg-red-500' : ''} ${notification.type === 'warning' ? 'bg-yellow-500' : ''} ${notification.type === 'info' ? 'bg-blue-500' : ''} text-white`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium">{notification.title}</h4>
                    <p className="mt-1 text-sm">{notification.message}</p>
                  </div>
                  <button
                    onClick={() => removeNotification(notification.id)}
                    className="ml-4 text-white hover:text-gray-200"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Users Section */}
          <div className="rounded-lg bg-white p-6 shadow">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Users</h2>
              <button
                onClick={handleCreateUser}
                disabled={createUserMutation.isPending}
                className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:opacity-50"
              >
                {createUserMutation.isPending ? 'Creating...' : 'Create User'}
              </button>
            </div>

            {usersLoading && <p className="text-gray-500">Loading users...</p>}
            {usersError && <p className="text-red-500">Error loading users</p>}

            {usersResponse && (
              <div className="space-y-2">
                <select
                  value={selectedUserId}
                  onChange={(e) => setSelectedUserId(Number(e.target.value))}
                  className="w-full rounded border p-2"
                >
                  {usersResponse.data.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.email})
                    </option>
                  ))}
                </select>

                <p className="text-sm text-gray-600">Total users: {usersResponse.data.length}</p>
              </div>
            )}

            {/* Selected User Details */}
            <div className="mt-4 border-t pt-4">
              <h3 className="mb-2 font-medium">Selected User Details:</h3>
              {userLoading && <p className="text-gray-500">Loading user...</p>}
              {userResponse && (
                <div className="rounded bg-gray-50 p-3 text-sm">
                  <p>
                    <strong>Name:</strong> {userResponse.data.name}
                  </p>
                  <p>
                    <strong>Username:</strong> {userResponse.data.username}
                  </p>
                  <p>
                    <strong>Email:</strong> {userResponse.data.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {userResponse.data.phone}
                  </p>
                  <p>
                    <strong>Website:</strong> {userResponse.data.website}
                  </p>
                  <p>
                    <strong>Company:</strong> {userResponse.data.company.name}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Posts Section */}
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="mb-4 text-xl font-semibold">Posts</h2>

            {postsLoading && <p className="text-gray-500">Loading posts...</p>}

            {postsResponse && (
              <div className="space-y-2">
                <select
                  value={selectedPostId}
                  onChange={(e) => setSelectedPostId(Number(e.target.value))}
                  className="w-full rounded border p-2"
                >
                  {postsResponse.data.slice(0, 10).map((post) => (
                    <option key={post.id} value={post.id}>
                      {post.title.substring(0, 50)}...
                    </option>
                  ))}
                </select>

                <p className="text-sm text-gray-600">
                  Total posts: {postsResponse.data.length} (showing first 10)
                </p>
              </div>
            )}

            {/* Selected Post Details */}
            <div className="mt-4 border-t pt-4">
              <h3 className="mb-2 font-medium">Selected Post:</h3>
              {postLoading && <p className="text-gray-500">Loading post...</p>}
              {postResponse && (
                <div className="rounded bg-gray-50 p-3 text-sm">
                  <p>
                    <strong>Title:</strong> {postResponse.data.title}
                  </p>
                  <p className="mt-2">
                    <strong>Body:</strong>
                  </p>
                  <p className="mt-1">{postResponse.data.body}</p>
                  <p className="mt-2 text-xs text-gray-500">
                    User ID: {postResponse.data.userId}, Post ID: {postResponse.data.id}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Comments Section */}
          <div className="rounded-lg bg-white p-6 shadow lg:col-span-2">
            <h2 className="mb-4 text-xl font-semibold">Comments for Post #{selectedPostId}</h2>

            {commentsLoading && <p className="text-gray-500">Loading comments...</p>}

            {commentsResponse && (
              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  Total comments: {commentsResponse.data.length}
                </p>

                <div className="grid max-h-96 grid-cols-1 gap-4 overflow-y-auto md:grid-cols-2">
                  {commentsResponse.data.map((comment) => (
                    <div key={comment.id} className="rounded bg-gray-50 p-3">
                      <div className="mb-2 flex items-start justify-between">
                        <p className="text-sm font-medium">{comment.name}</p>
                        <span className="text-xs text-gray-500">#{comment.id}</span>
                      </div>
                      <p className="mb-2 text-xs text-gray-600">{comment.email}</p>
                      <p className="text-sm">{comment.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* API Status */}
        <div className="mt-8 rounded-lg bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold">API Status</h2>
          <div className="grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
            <div className="text-center">
              <p className="font-medium">Users API</p>
              <p
                className={
                  usersLoading ? 'text-yellow-500' : usersError ? 'text-red-500' : 'text-green-500'
                }
              >
                {usersLoading ? 'Loading' : usersError ? 'Error' : 'Ready'}
              </p>
            </div>
            <div className="text-center">
              <p className="font-medium">Posts API</p>
              <p className={postsLoading ? 'text-yellow-500' : 'text-green-500'}>
                {postsLoading ? 'Loading' : 'Ready'}
              </p>
            </div>
            <div className="text-center">
              <p className="font-medium">Comments API</p>
              <p className={commentsLoading ? 'text-yellow-500' : 'text-green-500'}>
                {commentsLoading ? 'Loading' : 'Ready'}
              </p>
            </div>
            <div className="text-center">
              <p className="font-medium">Create User</p>
              <p className={createUserMutation.isPending ? 'text-yellow-500' : 'text-green-500'}>
                {createUserMutation.isPending ? 'Processing' : 'Ready'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
