# User Management UI

A modern React application for managing users with a clean architecture approach.

## Features

- ✅ **Fetch & Display Users** - Uses React Query to fetch data from JSONPlaceholder API
- ✅ **Add User** - Simple form with validation for creating new users
- ✅ **Delete User** - Delete users with confirmation
- ✅ **Search Functionality** - Client-side filtering by name
- ✅ **Loading States** - Proper loading indicators and error handling
- ✅ **Responsive Design** - Built with Material UI for a clean, modern interface

## Tech Stack

- **React 18** with TypeScript
- **React Query** for data fetching and state management
- **Material UI** for UI components and theming
- **Clean Architecture** with separated concerns

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── UserTable/      # User data table component
│   ├── UserForm/       # Add user form component
│   └── Search/         # Search input component
├── hooks/              # Custom React hooks
│   └── useUsers.ts     # User-related data fetching hooks
├── services/           # API service layer
│   └── api.ts          # API client and endpoints
├── types/              # TypeScript type definitions
│   └── user.ts         # User-related types
├── utils/              # Utility functions
│   └── filterUsers.ts  # User filtering logic
├── App.tsx             # Main application component
└── index.tsx           # Application entry point
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## API Integration

This application uses the JSONPlaceholder API:
- **Base URL**: `https://jsonplaceholder.typicode.com/users`
- **Endpoints**:
  - `GET /users` - Fetch all users
  - `POST /users` - Create a new user
  - `DELETE /users/:id` - Delete a user

## Architecture Highlights

### Clean Architecture Principles
- **Separation of Concerns**: UI, business logic, and data access are separated
- **Dependency Inversion**: Components depend on abstractions (hooks) rather than concrete implementations
- **Single Responsibility**: Each module has a single, well-defined purpose

### React Query Integration
- Automatic caching and background updates
- Optimistic updates for better UX
- Error handling and retry logic
- Query invalidation for data consistency

### TypeScript Benefits
- Type safety throughout the application
- Better IDE support and autocomplete
- Compile-time error detection
- Self-documenting code

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Future Enhancements

- [ ] Pagination for large datasets
- [ ] Edit user functionality
- [ ] Bulk operations
- [ ] Advanced filtering options
- [ ] User profile details view
- [ ] Export functionality
