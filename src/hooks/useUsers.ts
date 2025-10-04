import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { User, UserFormData, ApiResponse, PaginatedResponse } from '../types';

// Mock API functions - replace with actual API calls
const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

const fetchUsers = async (): Promise<User[]> => {
  // Mock data for demonstration
  return [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin',
      status: 'active',
      createdAt: '2023-01-01T00:00:00Z',
      updatedAt: '2023-01-01T00:00:00Z',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'user',
      status: 'active',
      createdAt: '2023-01-02T00:00:00Z',
      updatedAt: '2023-01-02T00:00:00Z',
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob@example.com',
      role: 'moderator',
      status: 'inactive',
      createdAt: '2023-01-03T00:00:00Z',
      updatedAt: '2023-01-03T00:00:00Z',
    },
  ];
};

const createUser = async (userData: UserFormData): Promise<User> => {
  // Mock API call
  const newUser: User = {
    id: Date.now(),
    ...userData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  return newUser;
};

const updateUser = async (id: number, userData: UserFormData): Promise<User> => {
  // Mock API call
  const updatedUser: User = {
    id,
    ...userData,
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: new Date().toISOString(),
  };
  return updatedUser;
};

const deleteUser = async (id: number): Promise<void> => {
  // Mock API call
  console.log(`Deleting user with id: ${id}`);
};

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createUser,
    onSuccess: (newUser) => {
      queryClient.setQueryData(['users'], (oldUsers: User[] | undefined) => 
        oldUsers ? [...oldUsers, newUser] : [newUser]
      );
    },
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UserFormData }) => 
      updateUser(id, data),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(['users'], (oldUsers: User[] | undefined) =>
        oldUsers?.map(user => user.id === updatedUser.id ? updatedUser : user)
      );
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: deleteUser,
    onSuccess: (_, deletedId) => {
      queryClient.setQueryData(['users'], (oldUsers: User[] | undefined) =>
        oldUsers?.filter(user => user.id !== deletedId)
      );
    },
  });
};
