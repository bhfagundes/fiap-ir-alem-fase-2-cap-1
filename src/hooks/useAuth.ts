import { useContext } from 'react';
import { AuthContext, AuthContextType } from '../contexts/AuthContext';

/**
 * Custom hook to consume AuthContext
 * Provides authentication state and methods
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};

/**
 * Helper hook that returns only authentication status
 * Useful for components that only need to check if user is authenticated
 */
export const useAuthStatus = (): boolean => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated;
};

/**
 * Helper hook that returns current user information
 * Returns null if user is not authenticated
 */
export const useCurrentUser = () => {
  const { user, isAuthenticated } = useAuth();
  return isAuthenticated ? user : null;
};

/**
 * Helper hook for authentication actions
 * Returns login and logout methods
 */
export const useAuthActions = () => {
  const { login, logout } = useAuth();
  return { login, logout };
};