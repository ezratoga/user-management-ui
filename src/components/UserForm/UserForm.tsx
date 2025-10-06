import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useCreateUser } from '../../hooks';
import { CreateUserRequest, User } from '../../types';

interface UserFormProps {
  onUserCreated: (user: User) => void;
}

export const UserForm: React.FC<UserFormProps> = ({ onUserCreated }) => {
  const [formData, setFormData] = useState<CreateUserRequest>({
    name: '',
    email: '',
  });
  const [errors, setErrors] = useState<Partial<CreateUserRequest>>({});

  const createUserMutation = useCreateUser();

  const validateForm = (): boolean => {
    const newErrors: Partial<CreateUserRequest> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    createUserMutation.mutate(formData, {
      onSuccess: (response) => {
        // Create a user object with the response data
        const newUser: User = {
          id: response.id,
          name: response.name,
          email: response.email,
          company: response.company,
        };
        onUserCreated(newUser);
        setFormData({ name: '', email: '' });
        setErrors({});
      },
    });
  };

  const handleChange = (field: keyof CreateUserRequest) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value,
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Add New User
      </Typography>
      
      {createUserMutation.isError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Error creating user: {createUserMutation.error?.message}
        </Alert>
      )}

      {createUserMutation.isSuccess && (
        <Alert severity="success" sx={{ mb: 2 }}>
          User created successfully!
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <TextField
            fullWidth
            label="Name"
            value={formData.name}
            onChange={handleChange('name')}
            error={!!errors.name}
            helperText={errors.name}
            disabled={createUserMutation.isPending}
          />
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={formData.email}
            onChange={handleChange('email')}
            error={!!errors.email}
            helperText={errors.email}
            disabled={createUserMutation.isPending}
          />
        </Box>
        
        <Button
          type="submit"
          variant="contained"
          disabled={createUserMutation.isPending}
          startIcon={createUserMutation.isPending ? <CircularProgress size={20} /> : null}
        >
          {createUserMutation.isPending ? 'Creating...' : 'Add User'}
        </Button>
      </Box>
    </Paper>
  );
};
