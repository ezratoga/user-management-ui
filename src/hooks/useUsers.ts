import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '../services';
import { CreateUserRequest } from '../types';

export const useUsers = () => {
  console.log('useUsers hook called, apiService:', apiService);
  return useQuery({
    queryKey: ['users'],
    queryFn: () => {
      console.log('queryFn called, apiService.getUsers:', apiService.getUsers);
      return apiService.getUsers();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userData: CreateUserRequest) => {
      return await apiService.createUser(userData);
    },
    onSuccess: () => {
      // Invalidate and refetch users after successful creation
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      return await apiService.deleteUser(id);
    },
    onSuccess: () => {
      // Invalidate and refetch users after successful deletion
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};
