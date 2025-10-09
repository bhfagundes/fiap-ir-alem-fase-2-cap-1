import React, { useMemo } from 'react';
import styles from '../styles/MetricCard.module.css';

export interface MetricCardProps {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
  loading?: boolean;
  error?: string;
  subtitle?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

/**
 * MetricCard component for displaying statistics
 * Reusable card component with loading and error states
 */
export const MetricCard: React.FC<MetricCardProps> = React.memo(({
  title,
  value,
  icon,
  loading = false,
  error,
  subtitle,
  trend
}) => {
  const trendInfo = useMemo(() => {
    if (!trend) return null;
    
    return {
      icon: trend.isPositive ? '↗️' : '↘️',
      className: trend.isPositive ? styles.positive : styles.negative,
      value: Math.abs(trend.value)
    };
  }, [trend]);
  if (loading) {
    return (
      <div className={`${styles.metricCard} ${styles.loading}`}>
        <div className={styles.loadingSpinner}></div>
        <div className={styles.loadingText}>Carregando...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${styles.metricCard} ${styles.error}`}>
        <div className={styles.errorIcon}>⚠️</div>
        <div className={styles.errorText}>{error}</div>
      </div>
    );
  }

  return (
    <div className={styles.metricCard}>
      <div className={styles.header}>
        {icon && <div className={styles.icon}>{icon}</div>}
        <h3 className={styles.title}>{title}</h3>
      </div>
      
      <div className={styles.content}>
        <div className={styles.value}>{value}</div>
        {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
        
        {trendInfo && (
          <div className={`${styles.trend} ${trendInfo.className}`}>
            <span className={styles.trendIcon}>
              {trendInfo.icon}
            </span>
            <span className={styles.trendValue}>{trendInfo.value}%</span>
          </div>
        )}
      </div>
    </div>
  );
});