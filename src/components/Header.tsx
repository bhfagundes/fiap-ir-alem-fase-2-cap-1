import React from 'react';
import { useAuth } from '../hooks/useAuth';
import styles from '../styles/Header.module.css';

interface HeaderProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

/**
 * Header component with navigation and user actions
 * Includes mobile hamburger menu and logout functionality
 */
export const Header: React.FC<HeaderProps> = ({ onToggleSidebar, isSidebarOpen }) => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        {/* Mobile hamburger menu button */}
        <button
          className={styles.hamburger}
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          <span className={`${styles.hamburgerLine} ${isSidebarOpen ? styles.active : ''}`}></span>
          <span className={`${styles.hamburgerLine} ${isSidebarOpen ? styles.active : ''}`}></span>
          <span className={`${styles.hamburgerLine} ${isSidebarOpen ? styles.active : ''}`}></span>
        </button>

        {/* Logo and title */}
        <div className={styles.logo}>
          <h1 className={styles.title}>CardioIA Portal</h1>
        </div>

        {/* User info and actions */}
        <div className={styles.userSection}>
          <span className={styles.userName}>
            Olá, {user?.name || user?.username}
          </span>
          <button
            className={styles.logoutButton}
            onClick={handleLogout}
            aria-label="Fazer logout"
          >
            Sair
          </button>
        </div>
      </div>
    </header>
  );
};