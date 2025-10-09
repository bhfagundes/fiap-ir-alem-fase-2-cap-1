import React, { useCallback, useMemo } from 'react';
import { Patient } from '../types/patient';
import styles from '../styles/PatientCard.module.css';

interface PatientCardProps {
  patient: Patient;
  onClick?: (patient: Patient) => void;
}

export const PatientCard: React.FC<PatientCardProps> = React.memo(({ patient, onClick }) => {
  const handleClick = useCallback(() => {
    if (onClick) {
      onClick(patient);
    }
  }, [onClick, patient]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      handleClick();
    }
  }, [onClick, handleClick]);

  const formattedAddress = useMemo(() => {
    return `${patient.address.street}, ${patient.address.suite}, ${patient.address.city} ${patient.address.zipcode}`;
  }, [patient.address]);

  const patientInitial = useMemo(() => {
    return patient.name.charAt(0).toUpperCase();
  }, [patient.name]);

  const medicalHistoryCount = useMemo(() => {
    return patient.medicalHistory?.length || 0;
  }, [patient.medicalHistory]);

  return (
    <div 
      className={`${styles.card} ${onClick ? styles.clickable : ''}`}
      onClick={handleClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.header}>
        <div className={styles.avatar}>
          {patientInitial}
        </div>
        <div className={styles.nameSection}>
          <h3 className={styles.name}>{patient.name}</h3>
          <span className={styles.age}>{patient.age} anos</span>
        </div>
      </div>
      
      <div className={styles.content}>
        <div className={styles.contactInfo}>
          <div className={styles.infoItem}>
            <span className={styles.label}>Email:</span>
            <span className={styles.value}>{patient.email}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>Telefone:</span>
            <span className={styles.value}>{patient.phone}</span>
          </div>
        </div>
        
        <div className={styles.addressInfo}>
          <div className={styles.infoItem}>
            <span className={styles.label}>Endereço:</span>
            <span className={styles.value}>{formattedAddress}</span>
          </div>
        </div>
      </div>
      
      {medicalHistoryCount > 0 && (
        <div className={styles.footer}>
          <span className={styles.historyLabel}>
            Histórico: {medicalHistoryCount} registro(s)
          </span>
        </div>
      )}
    </div>
  );
});