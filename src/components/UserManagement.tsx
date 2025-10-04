import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { User } from '../types';
import { useUsers, useCreateUser, useUpdateUser, useDeleteUser } from '../hooks/useUsers';
import UserTable from './UserTable';
import UserForm from './UserForm';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const UserManagementContent: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data: users = [], isLoading, error } = useUsers();
  const createUserMutation = useCreateUser();
  const updateUserMutation = useUpdateUser();
  const deleteUserMutation = useDeleteUser();

  const handleAddUser = () => {
    setSelectedUser(null);
    setShowForm(true);
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setShowForm(true);
  };

  const handleDeleteUser = (id: number) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteUserMutation.mutate(id);
    }
  };

  const handleFormSubmit = (userData: any) => {
    if (selectedUser) {
      updateUserMutation.mutate(
        { id: selectedUser.id, data: userData },
        {
          onSuccess: () => {
            setShowForm(false);
            setSelectedUser(null);
          },
        }
      );
    } else {
      createUserMutation.mutate(userData, {
        onSuccess: () => {
          setShowForm(false);
        },
      });
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setSelectedUser(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading users...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Error loading users</h3>
              <p className="mt-1 text-sm text-red-700">{error.message}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="bg-white shadow-sm rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-primary-600 to-primary-700">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-white">User Management System</h1>
              <button 
                onClick={handleAddUser} 
                className="btn btn-primary bg-white text-primary-600 hover:bg-gray-50 border-0"
              >
                Add New User
              </button>
            </div>
          </div>

          <div className="p-6">
            {showForm ? (
              <UserForm
                user={selectedUser}
                onSubmit={handleFormSubmit}
                onCancel={handleFormCancel}
                isLoading={createUserMutation.isPending || updateUserMutation.isPending}
              />
            ) : (
              <UserTable
                data={users}
                onEdit={handleEditUser}
                onDelete={handleDeleteUser}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const UserManagement: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <UserManagementContent />
    </QueryClientProvider>
  );
};

export default UserManagement;
