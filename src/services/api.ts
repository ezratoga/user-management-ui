import { User, CreateUserRequest, CreateUserResponse } from '../types';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

const request = async <T>(endpoint: string, options: RequestInit = {}): Promise<T> => {
  const url = `${BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

export const apiService = {
  async getUsers(): Promise<User[]> {
    console.log('apiService.getUsers called');
    return request<User[]>('/users');
  },

  async getUserById(id: number): Promise<User> {
    return request<User>(`/users/${id}`);
  },

  async createUser(userData: CreateUserRequest): Promise<CreateUserResponse> {
    return request<CreateUserResponse>('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  async updateUser(id: number, userData: Partial<CreateUserRequest>): Promise<User> {
    return request<User>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },

  async deleteUser(id: number): Promise<void> {
    await request<void>(`/users/${id}`, {
      method: 'DELETE',
    });
  },
};
