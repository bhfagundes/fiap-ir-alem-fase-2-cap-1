import React, { ReactNode } from 'react';
import styles from '../styles/AuthLayout.module.css';

interface AuthLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ 
  children, 
  title = "CardioIA Portal",
  subtitle = "Sistema de Gestão em Cardiologia"
}) => {
  return (
    <div className={styles.authLayout}>
      <div className={styles.authContainer}>
        <div className={styles.authCard}>
          <div className={styles.header}>
            <div className={styles.logo}>
              <div className={styles.logoIcon}>
                <svg 
                  width="40" 
                  height="40" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path 
                    d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" 
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div className={styles.logoText}>
                <h1 className={styles.title}>{title}</h1>
                <p className={styles.subtitle}>{subtitle}</p>
              </div>
            </div>
          </div>
          
          <div className={styles.content}>
            {children}
          </div>
          
          <div className={styles.footer}>
            <p className={styles.footerText}>
              © 2025 CardioIA Portal. Desenvolvido para demonstração FIAP.
            </p>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className={styles.backgroundDecoration}>
        <div className={styles.decorationCircle}></div>
        <div className={styles.decorationCircle}></div>
        <div className={styles.decorationCircle}></div>
      </div>
    </div>
  );
};