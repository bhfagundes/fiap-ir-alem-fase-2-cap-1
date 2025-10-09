import React, { useEffect, useState } from 'react';
import { MetricCard } from '../components/MetricCard';
import { usePatients } from '../hooks/usePatients';
import { useAppointments } from '../hooks/useAppointments';
import { DashboardService } from '../services/dashboardService';
import styles from '../styles/Dashboard.module.css';

/**
 * Dashboard page component
 * Displays metrics overview with real-time data from contexts
 */
export const Dashboard: React.FC = () => {
  const { patients, loading: patientsLoading, error: patientsError } = usePatients();
  const { appointments, loading: appointmentsLoading, error: appointmentsError } = useAppointments();
  const [systemHealth, setSystemHealth] = useState<{
    status: 'healthy' | 'warning' | 'critical';
    message: string;
  } | null>(null);

  const isLoading = patientsLoading || appointmentsLoading;
  const hasError = patientsError || appointmentsError;

  // Calculate metrics when data is available
  const metrics = React.useMemo(() => {
    if (isLoading || hasError) return null;
    return DashboardService.getFormattedMetrics(patients, appointments);
  }, [patients, appointments, isLoading, hasError]);

  // Update system health when data changes
  useEffect(() => {
    if (!isLoading && !hasError) {
      const health = DashboardService.getSystemHealth(patients, appointments);
      setSystemHealth(health);
    }
  }, [patients, appointments, isLoading, hasError]);

  if (hasError) {
    return (
      <div className={styles.dashboardPage}>
        <div className={styles.header}>
          <h1>Dashboard</h1>
        </div>
        <div className={styles.errorState}>
          <div className={styles.errorIcon}>⚠️</div>
          <h2>Erro ao carregar dados</h2>
          <p>{patientsError || appointmentsError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboardPage}>
      <div className={styles.header}>
        <h1>Dashboard</h1>
        <p>Visão geral do sistema CardioIA Portal</p>
        
        {systemHealth && (
          <div className={`${styles.healthStatus} ${styles[systemHealth.status]}`}>
            <span className={styles.healthIcon}>
              {systemHealth.status === 'healthy' ? '✅' : 
               systemHealth.status === 'warning' ? '⚠️' : '❌'}
            </span>
            <span>{systemHealth.message}</span>
          </div>
        )}
      </div>

      <div className={styles.metricsGrid}>
        <MetricCard
          title={metrics?.patients.title || 'Total de Pacientes'}
          value={metrics?.patients.value || 0}
          icon={metrics?.patients.icon}
          subtitle={metrics?.patients.subtitle}
          trend={metrics?.patients.trend}
          loading={isLoading}
          error={hasError ? 'Erro ao carregar' : undefined}
        />
        
        <MetricCard
          title={metrics?.appointments.title || 'Consultas Agendadas'}
          value={metrics?.appointments.value || 0}
          icon={metrics?.appointments.icon}
          subtitle={metrics?.appointments.subtitle}
          trend={metrics?.appointments.trend}
          loading={isLoading}
          error={hasError ? 'Erro ao carregar' : undefined}
        />
        
        <MetricCard
          title={metrics?.completed.title || 'Consultas Realizadas'}
          value={metrics?.completed.value || 0}
          icon={metrics?.completed.icon}
          subtitle={metrics?.completed.subtitle}
          loading={isLoading}
          error={hasError ? 'Erro ao carregar' : undefined}
        />
        
        <MetricCard
          title={metrics?.recent.title || 'Atividade Recente'}
          value={metrics?.recent.value || 0}
          icon={metrics?.recent.icon}
          subtitle={metrics?.recent.subtitle}
          loading={isLoading}
          error={hasError ? 'Erro ao carregar' : undefined}
        />
      </div>

      {!isLoading && !hasError && appointments.length === 0 && patients.length === 0 && (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📊</div>
          <h2>Bem-vindo ao CardioIA Portal</h2>
          <p>Comece cadastrando pacientes e agendando consultas para ver as métricas aqui.</p>
        </div>
      )}
    </div>
  );
};