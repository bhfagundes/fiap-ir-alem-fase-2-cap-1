import React from 'react';
import styles from '../styles/ErrorMessage.module.css';

interface ErrorMessageProps {
  message: string;
  type?: 'error' | 'warning' | 'info';
  showRetry?: boolean;
  onRetry?: () => void;
  className?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  type = 'error',
  showRetry = false,
  onRetry,
  className = ''
}) => {
  const containerClasses = [
    styles.errorContainer,
    styles[type],
    className
  ].filter(Boolean).join(' ');

  const getIcon = () => {
    switch (type) {
      case 'warning':
        return '⚠️';
      case 'info':
        return 'ℹ️';
      default:
        return '❌';
    }
  };

  return (
    <div 
      className={containerClasses}
      role="alert"
      aria-live="polite"
    >
      <div className={styles.content}>
        <span className={styles.icon} aria-hidden="true">
          {getIcon()}
        </span>
        <span className={styles.message}>{message}</span>
      </div>
      {showRetry && onRetry && (
        <button 
          className={styles.retryButton}
          onClick={onRetry}
          type="button"
          aria-label="Retry action"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;