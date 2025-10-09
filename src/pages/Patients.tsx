import React, { useEffect } from 'react';
import { usePatients } from '../hooks/usePatients';
import { PatientCard } from '../components/PatientCard';
import { Patient } from '../types/patient';
import styles from '../styles/Patients.module.css';

/**
 * Patients page component
 * Displays list of patients with loading states and error handling
 */
export const Patients: React.FC = () => {
  const {
    patients,
    loading,
    error,
    loadPatients,
    clearError,
    hasPatients,
    getTotalPatients,
  } = usePatients();

  // Load patients on component mount
  useEffect(() => {
    loadPatients();
  }, [loadPatients]);

  const handlePatientClick = (patient: Patient) => {
    // Future: Navigate to patient details or open modal
    console.log('Patient clicked:', patient);
  };

  const handleRetry = () => {
    clearError();
    loadPatients();
  };

  // Loading state
  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Pacientes</h1>
        </div>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p className={styles.loadingText}>Carregando pacientes...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Pacientes</h1>
        </div>
        <div className={styles.errorContainer}>
          <div className={styles.errorIcon}>⚠️</div>
          <h2 className={styles.errorTitle}>Erro ao carregar pacientes</h2>
          <p className={styles.errorMessage}>{error}</p>
          <button 
            className={styles.retryButton}
            onClick={handleRetry}
          >
            Tentar novamente
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (!hasPatients()) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Pacientes</h1>
        </div>
        <div className={styles.emptyContainer}>
          <div className={styles.emptyIcon}>👥</div>
          <h2 className={styles.emptyTitle}>Nenhum paciente encontrado</h2>
          <p className={styles.emptyMessage}>
            Não há pacientes cadastrados no sistema no momento.
          </p>
          <button 
            className={styles.retryButton}
            onClick={handleRetry}
          >
            Recarregar
          </button>
        </div>
      </div>
    );
  }

  // Success state with patient list
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Pacientes</h1>
        <div className={styles.stats}>
          <span className={styles.count}>
            {getTotalPatients()} paciente{getTotalPatients() !== 1 ? 's' : ''} cadastrado{getTotalPatients() !== 1 ? 's' : ''}
          </span>
        </div>
      </div>
      
      <div className={styles.patientGrid}>
        {patients.map((patient) => (
          <PatientCard
            key={patient.id}
            patient={patient}
            onClick={handlePatientClick}
          />
        ))}
      </div>
    </div>
  );
};