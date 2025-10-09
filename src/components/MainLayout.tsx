import React, { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import styles from '../styles/MainLayout.module.css';

interface MainLayoutProps {
  children: React.ReactNode;
}

/**
 * MainLayout component that provides the main application layout
 * Includes Header, Sidebar, and main content area
 * Handles responsive sidebar toggle functionality
 */
export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className={styles.layout}>
      <Header 
        onToggleSidebar={toggleSidebar} 
        isSidebarOpen={isSidebarOpen} 
      />
      
      <div className={styles.container}>
        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={closeSidebar} 
        />
        
        <main className={styles.main}>
          <div className={styles.content}>
            {children}
          </div>
          <footer className={styles.footer}>
            <p className={styles.footerText}>
              © 2025 CardioIA Portal. Desenvolvido para demonstração FIAP.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};