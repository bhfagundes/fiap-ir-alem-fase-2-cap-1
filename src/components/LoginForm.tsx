import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { LoginCredentials } from '../contexts/AuthContext';
import styles from '../styles/LoginForm.module.css';

interface LoginFormProps {
  onLoginSuccess?: () => void;
}

interface FormErrors {
  username?: string;
  password?: string;
  general?: string;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLoginSuccess }) => {
  const { login, loading, error } = useAuth();
  const [credentials, setCredentials] = useState<LoginCredentials>({
    username: '',
    password: ''
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ username: boolean; password: boolean }>({
    username: false,
    password: false
  });

  // Validation rules
  const validateField = (name: keyof LoginCredentials, value: string): string | undefined => {
    switch (name) {
      case 'username':
        if (!value.trim()) {
          return 'Nome de usuário é obrigatório';
        }
        if (value.length < 3) {
          return 'Nome de usuário deve ter pelo menos 3 caracteres';
        }
        return undefined;
      case 'password':
        if (!value) {
          return 'Senha é obrigatória';
        }
        if (value.length < 6) {
          return 'Senha deve ter pelo menos 6 caracteres';
        }
        return undefined;
      default:
        return undefined;
    }
  };

  // Validate all fields
  const validateForm = (): boolean => {
    const errors: FormErrors = {};
    
    errors.username = validateField('username', credentials.username);
    errors.password = validateField('password', credentials.password);

    setFormErrors(errors);
    return !errors.username && !errors.password;
  };

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const fieldName = name as keyof LoginCredentials;
    
    setCredentials(prev => ({
      ...prev,
      [fieldName]: value
    }));

    // Clear field error when user starts typing
    if (touched[fieldName] && formErrors[fieldName]) {
      const fieldError = validateField(fieldName, value);
      setFormErrors(prev => ({
        ...prev,
        [fieldName]: fieldError
      }));
    }
  };

  // Handle input blur
  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    const fieldName = name as keyof LoginCredentials;
    
    setTouched(prev => ({
      ...prev,
      [fieldName]: true
    }));

    // Validate field on blur
    const fieldError = validateField(fieldName, credentials[fieldName]);
    setFormErrors(prev => ({
      ...prev,
      [fieldName]: fieldError
    }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({ username: true, password: true });
    
    // Validate form
    if (!validateForm()) {
      return;
    }

    // Clear any previous general errors
    setFormErrors(prev => ({ ...prev, general: undefined }));

    try {
      const success = await login(credentials);
      if (success) {
        // Clear form on successful login
        setCredentials({ username: '', password: '' });
        setFormErrors({});
        setTouched({ username: false, password: false });
        onLoginSuccess?.();
      }
    } catch (err) {
      // Handle any unexpected errors
      setFormErrors(prev => ({
        ...prev,
        general: 'Erro inesperado durante o login'
      }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.loginForm} noValidate>
      <div className={styles.formGroup}>
        <label htmlFor="username" className={styles.label}>
          Nome de usuário
        </label>
        <input
          type="text"
          id="username"
          name="username"
          value={credentials.username}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          className={`${styles.input} ${
            touched.username && formErrors.username ? styles.inputError : ''
          }`}
          placeholder="Digite seu nome de usuário"
          disabled={loading}
          autoComplete="username"
        />
        {touched.username && formErrors.username && (
          <span className={styles.errorMessage}>{formErrors.username}</span>
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="password" className={styles.label}>
          Senha
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={credentials.password}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          className={`${styles.input} ${
            touched.password && formErrors.password ? styles.inputError : ''
          }`}
          placeholder="Digite sua senha"
          disabled={loading}
          autoComplete="current-password"
        />
        {touched.password && formErrors.password && (
          <span className={styles.errorMessage}>{formErrors.password}</span>
        )}
      </div>

      {/* Display authentication error from context */}
      {error && (
        <div className={styles.errorMessage}>
          {error}
        </div>
      )}

      {/* Display general form errors */}
      {formErrors.general && (
        <div className={styles.errorMessage}>
          {formErrors.general}
        </div>
      )}

      <button
        type="submit"
        className={styles.submitButton}
        disabled={loading}
      >
        {loading ? (
          <span className={styles.loadingText}>
            <span className={styles.spinner}></span>
            Entrando...
          </span>
        ) : (
          'Entrar'
        )}
      </button>

      {/* Demo credentials hint */}
      <div className={styles.demoHint}>
        <small>
          <strong>Demo:</strong> usuário: admin, senha: admin123
        </small>
      </div>
    </form>
  );
};