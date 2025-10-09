/**
 * Authentication Service
 * 
 * This service handles all authentication-related operations including:
 * - Mock login validation with predefined credentials
 * - JWT token simulation for demonstration purposes
 * - localStorage management for session persistence
 * - Token validation and session restoration
 * 
 * Note: This is a mock implementation for demonstration purposes.
 * In a real application, this would integrate with a backend authentication API.
 */

import { User, LoginCredentials } from '../contexts/AuthContext';

// Mock credentials for demonstration purposes
// In production, these would be validated against a backend API
const MOCK_CREDENTIALS = {
  username: 'admin',
  password: 'admin123'
};

// Mock user data returned after successful authentication
const MOCK_USER: User = {
  id: '1',
  username: 'admin',
  name: 'Dr. Admin'
};

/**
 * Generates a mock JWT token for demonstration purposes
 * 
 * This function creates a JWT-like token using base64 encoding.
 * In a real application, this would be handled by the backend server
 * using proper JWT libraries and secret keys.
 * 
 * @param user - User object to encode in the token
 * @returns Mock JWT token string
 */
const generateMockJWT = (user: User): string => {
  const header = { alg: 'HS256', typ: 'JWT' };
  const payload = {
    sub: user.id,
    username: user.username,
    name: user.name,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours
  };

  // Simple base64 encoding for simulation (not secure, just for demo)
  const encodedHeader = btoa(JSON.stringify(header));
  const encodedPayload = btoa(JSON.stringify(payload));
  const signature = btoa(`${encodedHeader}.${encodedPayload}.mock_signature`);

  return `${encodedHeader}.${encodedPayload}.${signature}`;
};

/**
 * Decodes and validates a mock JWT token
 * 
 * This function decodes the base64-encoded token and checks its validity.
 * It verifies the token structure and expiration time.
 * 
 * @param token - JWT token string to decode
 * @returns Object containing user data and validity status
 */
const decodeMockJWT = (token: string): { user: User; isValid: boolean } => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) {
      return { user: MOCK_USER, isValid: false };
    }

    const payload = JSON.parse(atob(parts[1]));
    const now = Math.floor(Date.now() / 1000);

    // Check if token is expired
    if (payload.exp && payload.exp < now) {
      return { user: MOCK_USER, isValid: false };
    }

    const user: User = {
      id: payload.sub,
      username: payload.username,
      name: payload.name
    };

    return { user, isValid: true };
  } catch (error) {
    return { user: MOCK_USER, isValid: false };
  }
};

/**
 * Authentication Service Object
 * 
 * Provides all authentication-related functionality for the application.
 * This service is used by the AuthContext to manage user authentication state.
 */
export const authService = {
  /**
   * Authenticates user with mock credentials
   * 
   * Validates the provided credentials against mock data and returns
   * user information with a JWT token if successful.
   * 
   * @param credentials - User login credentials
   * @returns Promise resolving to user and token data
   * @throws Error if credentials are invalid
   */
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Validate credentials
    if (
      credentials.username === MOCK_CREDENTIALS.username &&
      credentials.password === MOCK_CREDENTIALS.password
    ) {
      const token = generateMockJWT(MOCK_USER);
      
      // Store in localStorage
      localStorage.setItem('cardio_token', token);
      localStorage.setItem('cardio_user', JSON.stringify(MOCK_USER));

      return { user: MOCK_USER, token };
    } else {
      throw new Error('Credenciais inválidas');
    }
  },

  // Validate stored token
  validateToken(token: string): { user: User; isValid: boolean } {
    if (!token) {
      return { user: MOCK_USER, isValid: false };
    }

    return decodeMockJWT(token);
  },

  // Get stored token from localStorage
  getStoredToken(): string | null {
    return localStorage.getItem('cardio_token');
  },

  // Get stored user from localStorage
  getStoredUser(): User | null {
    const userStr = localStorage.getItem('cardio_user');
    if (!userStr) return null;

    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  // Remove stored authentication data
  clearStoredAuth(): void {
    localStorage.removeItem('cardio_token');
    localStorage.removeItem('cardio_user');
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = this.getStoredToken();
    if (!token) return false;

    const { isValid } = this.validateToken(token);
    return isValid;
  },

  // Restore session from localStorage
  restoreSession(): { user: User; token: string } | null {
    const token = this.getStoredToken();
    const user = this.getStoredUser();

    if (!token || !user) return null;

    const { isValid } = this.validateToken(token);
    if (!isValid) {
      this.clearStoredAuth();
      return null;
    }

    return { user, token };
  }
};