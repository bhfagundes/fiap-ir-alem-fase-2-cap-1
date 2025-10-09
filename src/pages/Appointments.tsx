import React, { useState, useEffect } from 'react';
import { AppointmentForm } from '../components/AppointmentForm';
import { AppointmentCard } from '../components/AppointmentCard';
import { useAppointments, useUpcomingAppointments, useAppointmentsByStatus } from '../hooks/useAppointments';
import { Appointment, AppointmentStatus } from '../types/appointment';
import styles from '../styles/Appointments.module.css';

/**
 * Appointments page component
 * Manages appointment scheduling and displays appointment list
 */
export const Appointments: React.FC = () => {
  const { 
    appointments, 
    loading, 
    error, 
    deleteAppointment, 
    clearError
  } = useAppointments();
  
  const upcomingAppointments = useUpcomingAppointments();
  const scheduledAppointments = useAppointmentsByStatus(AppointmentStatus.SCHEDULED);
  const completedAppointments = useAppointmentsByStatus(AppointmentStatus.COMPLETED);
  const cancelledAppointments = useAppointmentsByStatus(AppointmentStatus.CANCELLED);
  
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'all' | 'completed' | 'cancelled'>('upcoming');

  // Handle form success
  const handleFormSuccess = () => {
    setShowForm(false);
    // Show upcoming appointments after creating new one
    setActiveTab('upcoming');
  };

  // Handle form cancel
  const handleFormCancel = () => {
    setShowForm(false);
  };

  // Handle edit appointment - now handled inline by AppointmentCard
  // Removed placeholder function as editing is now handled directly in the card

  // Handle delete appointment
  const handleDeleteAppointment = async (appointmentId: string) => {
    try {
      await deleteAppointment(appointmentId);
    } catch (error) {
      console.error('Error deleting appointment:', error);
      // Error handling is managed by the context
    }
  };

  // Clear error when component mounts or when user interacts
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        clearError();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, clearError]);

  // Get appointments for current tab
  const getCurrentTabAppointments = (): Appointment[] => {
    switch (activeTab) {
      case 'upcoming':
        return upcomingAppointments;
      case 'all':
        return scheduledAppointments;
      case 'completed':
        return completedAppointments;
      case 'cancelled':
        return cancelledAppointments;
      default:
        return [];
    }
  };

  const currentAppointments = getCurrentTabAppointments();

  // Get tab display name
  const getTabDisplayName = (tab: string): string => {
    switch (tab) {
      case 'upcoming':
        return 'Próximas';
      case 'all':
        return 'Agendadas';
      case 'completed':
        return 'Concluídas';
      case 'cancelled':
        return 'Canceladas';
      default:
        return tab;
    }
  };

  return (
    <div className={styles.appointmentsPage}>
      <div className={styles.header}>
        <div className={styles.titleSection}>
          <h1 className={styles.title}>Consultas</h1>
          <p className={styles.subtitle}>
            Gerencie agendamentos e consultas dos pacientes
          </p>
        </div>
        
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className={styles.newAppointmentButton}
          >
            + Nova Consulta
          </button>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className={styles.errorMessage}>
          <span>❌ {error}</span>
          <button 
            onClick={clearError}
            className={styles.closeError}
            aria-label="Fechar erro"
          >
            ×
          </button>
        </div>
      )}

      {/* Appointment Form */}
      {showForm && (
        <div className={styles.formSection}>
          <AppointmentForm
            onSuccess={handleFormSuccess}
            onCancel={handleFormCancel}
          />
        </div>
      )}

      {/* Appointments List */}
      {!showForm && (
        <div className={styles.appointmentsSection}>
          {/* Statistics */}
          <div className={styles.stats}>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>{upcomingAppointments.length}</span>
              <span className={styles.statLabel}>Próximas</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>{scheduledAppointments.length}</span>
              <span className={styles.statLabel}>Agendadas</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>{completedAppointments.length}</span>
              <span className={styles.statLabel}>Concluídas</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>{appointments.length}</span>
              <span className={styles.statLabel}>Total</span>
            </div>
          </div>

          {/* Tabs */}
          <div className={styles.tabs}>
            {(['upcoming', 'all', 'completed', 'cancelled'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
              >
                {getTabDisplayName(tab)}
                <span className={styles.tabCount}>
                  ({getCurrentTabAppointments().length})
                </span>
              </button>
            ))}
          </div>

          {/* Loading State */}
          {loading && (
            <div className={styles.loadingState}>
              <div className={styles.spinner}></div>
              <p>Carregando consultas...</p>
            </div>
          )}

          {/* Appointments Grid */}
          {!loading && (
            <div className={styles.appointmentsGrid}>
              {currentAppointments.length === 0 ? (
                <div className={styles.emptyState}>
                  <div className={styles.emptyIcon}>📅</div>
                  <h3 className={styles.emptyTitle}>
                    {activeTab === 'upcoming' && 'Nenhuma consulta próxima'}
                    {activeTab === 'all' && 'Nenhuma consulta agendada'}
                    {activeTab === 'completed' && 'Nenhuma consulta concluída'}
                    {activeTab === 'cancelled' && 'Nenhuma consulta cancelada'}
                  </h3>
                  <p className={styles.emptyDescription}>
                    {activeTab === 'upcoming' && 'Suas próximas consultas aparecerão aqui'}
                    {activeTab === 'all' && 'Consultas agendadas aparecerão aqui'}
                    {activeTab === 'completed' && 'Consultas concluídas aparecerão aqui'}
                    {activeTab === 'cancelled' && 'Consultas canceladas aparecerão aqui'}
                  </p>
                  {(activeTab === 'upcoming' || activeTab === 'all') && (
                    <button
                      onClick={() => setShowForm(true)}
                      className={styles.emptyActionButton}
                    >
                      Agendar primeira consulta
                    </button>
                  )}
                </div>
              ) : (
                currentAppointments.map(appointment => (
                  <AppointmentCard
                    key={appointment.id}
                    appointment={appointment}
                    onDelete={handleDeleteAppointment}
                    showActions={true}
                  />
                ))
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};