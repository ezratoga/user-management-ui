export interface User {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
  address?: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  phone?: string;
  website?: string;
}

export interface CreateUserRequest {
  name: string;
  email: string;
}

export interface CreateUserResponse {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

export interface UpdateUserRequest extends Partial<CreateUserRequest> {
  id: number;
}

export interface ApiError {
  message: string;
  status?: number;
}
