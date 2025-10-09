import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { LoginForm } from '../components/LoginForm';
import { useAuth } from '../hooks/useAuth';

/**
 * Login page component
 * Provides authentication interface with form validation and error handling
 */
export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // Redirect to dashboard if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Handle successful login
  const handleLoginSuccess = () => {
    navigate('/dashboard', { replace: true });
  };

  return (
    <AuthLayout 
      title="CardioIA Portal"
      subtitle="Sistema de Gestão em Cardiologia"
    >
      <LoginForm onLoginSuccess={handleLoginSuccess} />
    </AuthLayout>
  );
};