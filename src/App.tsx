import React, { useState, useMemo } from 'react';
import {
  Container,
  Typography,
  Box,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UserTable } from './components/UserTable';
import { UserForm } from './components/UserForm';
import { Search } from './components/Search';
import { useUsers } from './hooks';
import { filterUsersByName } from './utils';
import { User } from './types';

// Create a custom theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    h4: {
      fontWeight: 600,
    },
  },
});

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const AppContent: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [localUsers, setLocalUsers] = useState<User[]>([]);
  const [deletedUserIds, setDeletedUserIds] = useState<Set<number>>(new Set());
  const { data: apiUsers = [], isLoading, error } = useUsers();

  // Combine API users with local users, excluding deleted ones
  const allUsers = useMemo(() => {
    const combinedUsers = [...apiUsers, ...localUsers];
    return combinedUsers.filter(user => !deletedUserIds.has(user.id));
  }, [apiUsers, localUsers, deletedUserIds]);

  const filteredUsers = useMemo(() => {
    return filterUsersByName(allUsers, searchTerm);
  }, [allUsers, searchTerm]);

  // Reset to first page when search term changes
  React.useEffect(() => {
    setPage(0);
  }, [searchTerm]);

  const paginatedUsers = useMemo(() => {
    const startIndex = page * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    return filteredUsers.slice(startIndex, endIndex);
  }, [filteredUsers, page, rowsPerPage]);

  const handlePageChange = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to first page when changing rows per page
  };

  const handleUserCreated = (newUser: User) => {
    // Add the new user to local state with a temporary ID
    const tempId = Date.now(); // Use timestamp as temporary ID
    const userWithTempId = { ...newUser, id: tempId };
    setLocalUsers(prev => [...prev, userWithTempId]);
  };

  const handleDeleteUser = (id: number) => {
    // Check if it's a local user (high ID) or API user
    if (id > 1000) { // Local users have high IDs
      setLocalUsers(prev => prev.filter(user => user.id !== id));
    } else {
      // API user - add to deleted set
      setDeletedUserIds(prev => new Set(Array.from(prev).concat(id)));
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          User Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your users with ease. Add, view, and delete users from the system.
        </Typography>
      </Box>

      <UserForm onUserCreated={handleUserCreated} />

      <Search
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search users by name..."
      />

      <UserTable
        users={paginatedUsers}
        isLoading={isLoading}
        error={error}
        onDeleteUser={handleDeleteUser}
        page={page}
        rowsPerPage={rowsPerPage}
        totalCount={filteredUsers.length}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleRowsPerPageChange}
      />
    </Container>
  );
};

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppContent />
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
