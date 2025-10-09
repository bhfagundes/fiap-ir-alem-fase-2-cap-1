import React, { useState, useEffect, useMemo } from 'react';
import { AppointmentForm } from '../components/AppointmentForm';
import { AppointmentCard } from '../components/AppointmentCard';
import { DataTable, Column } from '../components/DataTable';
import { PatientInfo } from '../components/PatientInfo';
import { useAppointments, useUpcomingAppointments, useAppointmentsByStatus } from '../hooks/useAppointments';
import { usePatients } from '../hooks/usePatients';
import { Appointment, AppointmentStatus, AppointmentType } from '../types/appointment';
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
  
  const { patients } = usePatients();
  
  const upcomingAppointments = useUpcomingAppointments();
  const scheduledAppointments = useAppointmentsByStatus(AppointmentStatus.SCHEDULED);
  const completedAppointments = useAppointmentsByStatus(AppointmentStatus.COMPLETED);
  const cancelledAppointments = useAppointmentsByStatus(AppointmentStatus.CANCELLED);
  
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'all' | 'completed' | 'cancelled'>('upcoming');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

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

  // Get patient by ID
  const getPatientById = (patientId: number) => {
    return patients.find(p => p.id === patientId);
  };

  // Format appointment type
  const formatAppointmentType = (type: AppointmentType): string => {
    switch (type) {
      case AppointmentType.CONSULTATION:
        return 'Consulta';
      case AppointmentType.EXAM:
        return 'Exame';
      case AppointmentType.FOLLOW_UP:
        return 'Retorno';
      default:
        return type;
    }
  };

  // Format appointment status
  const formatAppointmentStatus = (status: AppointmentStatus): string => {
    switch (status) {
      case AppointmentStatus.SCHEDULED:
        return 'Agendado';
      case AppointmentStatus.COMPLETED:
        return 'Concluído';
      case AppointmentStatus.CANCELLED:
        return 'Cancelado';
      default:
        return status;
    }
  };

  // Get status badge class
  const getStatusBadgeClass = (status: AppointmentStatus): string => {
    switch (status) {
      case AppointmentStatus.SCHEDULED:
        return styles.statusScheduled;
      case AppointmentStatus.COMPLETED:
        return styles.statusCompleted;
      case AppointmentStatus.CANCELLED:
        return styles.statusCancelled;
      default:
        return '';
    }
  };

  // Table columns configuration
  const tableColumns: Column<Appointment>[] = useMemo(() => [
    {
      key: 'patientName',
      title: 'Paciente',
      render: (_, record) => {
        const patient = getPatientById(record.patientId);
        return patient ? (
          <PatientInfo 
            patient={patient} 
            compact 
            showAvatar 
            className={styles.tablePatientInfo}
          />
        ) : (
          <div className={styles.patientFallback}>
            <span className={styles.patientName}>{record.patientName}</span>
            <span className={styles.patientId}>ID: {record.patientId}</span>
          </div>
        );
      },
      sortable: true,
      width: '300px',
    },
    {
      key: 'date',
      title: 'Data',
      render: (value) => new Date(value).toLocaleDateString('pt-BR', {
        weekday: 'short',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
      sortable: true,
      width: '140px',
    },
    {
      key: 'time',
      title: 'Horário',
      render: (value) => value,
      sortable: true,
      width: '100px',
      align: 'center',
    },
    {
      key: 'type',
      title: 'Tipo',
      render: (value) => (
        <span className={`${styles.typeTag} ${styles[`type-${value}`]}`}>
          {formatAppointmentType(value)}
        </span>
      ),
      sortable: true,
      width: '120px',
      align: 'center',
    },
    {
      key: 'status',
      title: 'Status',
      render: (value) => (
        <span className={`${styles.statusBadge} ${getStatusBadgeClass(value)}`}>
          {formatAppointmentStatus(value)}
        </span>
      ),
      sortable: true,
      width: '120px',
      align: 'center',
    },
    {
      key: 'notes',
      title: 'Observações',
      render: (value) => value ? (
        <div className={styles.notesPreview} title={value}>
          {value.length > 50 ? `${value.substring(0, 50)}...` : value}
        </div>
      ) : (
        <span className={styles.noNotes}>-</span>
      ),
      width: '200px',
    },
    {
      key: 'actions',
      title: 'Ações',
      render: (_, record) => (
        <div className={styles.tableActions}>
          <button
            onClick={() => handleDeleteAppointment(record.id)}
            className={`${styles.actionBtn} ${styles.deleteBtn}`}
            title="Remover consulta"
          >
            🗑️
          </button>
        </div>
      ),
      width: '80px',
      align: 'center',
    },
  ], [patients]);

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
          <div className={styles.headerActions}>
            <div className={styles.viewModeSelector}>
              <button
                onClick={() => setViewMode('cards')}
                className={`${styles.viewModeBtn} ${viewMode === 'cards' ? styles.active : ''}`}
                title="Visualização em cartões"
              >
                📋
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`${styles.viewModeBtn} ${viewMode === 'table' ? styles.active : ''}`}
                title="Visualização em tabela"
              >
                📊
              </button>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className={styles.newAppointmentButton}
            >
              + Nova Consulta
            </button>
          </div>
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

          {/* Appointments Content */}
          {!loading && (
            <>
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
              ) : viewMode === 'cards' ? (
                <div className={styles.appointmentsGrid}>
                  {currentAppointments.map(appointment => (
                    <AppointmentCard
                      key={appointment.id}
                      appointment={appointment}
                      onDelete={handleDeleteAppointment}
                      showActions={true}
                    />
                  ))}
                </div>
              ) : (
                <div className={styles.appointmentsTable}>
                  <DataTable
                    data={currentAppointments}
                    columns={tableColumns}
                    loading={loading}
                    emptyText="Nenhuma consulta encontrada"
                    pagination={{
                      pageSize: 10,
                      showSizeChanger: true,
                      showTotal: true,
                    }}
                    rowKey="id"
                    size="medium"
                    striped
                    hoverable
                    className={styles.dataTable}
                  />
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};