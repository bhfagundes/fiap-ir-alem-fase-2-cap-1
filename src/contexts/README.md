# Authentication System

## Overview
The authentication system is implemented using React Context API with useReducer for state management.

## Components

### AuthContext
- Manages global authentication state
- Uses useReducer for complex state transitions
- Provides login/logout methods
- Handles session restoration from localStorage

### authService
- Mock authentication service with JWT simulation
- Validates credentials against mock data (admin/admin123)
- Manages localStorage token persistence
- Provides token validation and session restoration

### useAuth Hook
- Custom hook to consume AuthContext
- Provides helper hooks for specific use cases:
  - `useAuthStatus()` - returns authentication status
  - `useCurrentUser()` - returns current user or null
  - `useAuthActions()` - returns login/logout methods

## Usage

```tsx
// Wrap your app with AuthProvider
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      {/* Your app components */}
    </AuthProvider>
  );
}

// Use in components
import { useAuth } from './hooks/useAuth';

function LoginComponent() {
  const { login, loading, error } = useAuth();
  
  const handleLogin = async () => {
    const success = await login({ username: 'admin', password: 'admin123' });
    if (success) {
      // Handle successful login
    }
  };
}
```

## Mock Credentials
- Username: `admin`
- Password: `admin123`