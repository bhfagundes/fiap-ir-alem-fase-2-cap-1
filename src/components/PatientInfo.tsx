import React from 'react';
import { Patient } from '../types/patient';
import styles from '../styles/PatientInfo.module.css';

interface PatientInfoProps {
  patient: Patient;
  compact?: boolean;
  showAvatar?: boolean;
  showMedicalInfo?: boolean;
  showContactInfo?: boolean;
  className?: string;
}

export const PatientInfo: React.FC<PatientInfoProps> = ({
  patient,
  compact = false,
  showAvatar = true,
  showMedicalInfo = false,
  showContactInfo = false,
  className = '',
}) => {
  const getRiskLevelInfo = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high':
        return { label: 'Alto Risco', className: styles.riskHigh, icon: '🔴' };
      case 'medium':
        return { label: 'Risco Médio', className: styles.riskMedium, icon: '🟡' };
      case 'low':
        return { label: 'Baixo Risco', className: styles.riskLow, icon: '🟢' };
      default:
        return { label: 'Não Definido', className: styles.riskUnknown, icon: '⚪' };
    }
  };

  const getGenderIcon = (gender: string) => {
    switch (gender) {
      case 'male':
        return '👨';
      case 'female':
        return '👩';
      default:
        return '👤';
    }
  };

  const formatAge = (age: number, dateOfBirth: string) => {
    const birthDate = new Date(dateOfBirth);
    const today = new Date();
    const calculatedAge = today.getFullYear() - birthDate.getFullYear();
    
    return `${age} anos (${birthDate.toLocaleDateString('pt-BR')})`;
  };

  const validatePatientData = () => {
    const issues: string[] = [];
    
    if (!patient.name || patient.name.trim().length < 2) {
      issues.push('Nome incompleto');
    }
    
    if (!patient.email || !patient.email.includes('@')) {
      issues.push('Email inválido');
    }
    
    if (!patient.phone || patient.phone.length < 10) {
      issues.push('Telefone incompleto');
    }
    
    if (!patient.emergencyContact?.name) {
      issues.push('Contato de emergência não informado');
    }
    
    return issues;
  };

  const riskInfo = getRiskLevelInfo(patient.riskLevel);
  const validationIssues = validatePatientData();

  if (compact) {
    return (
      <div className={`${styles.patientInfoCompact} ${className}`}>
        {showAvatar && patient.avatar && (
          <img 
            src={patient.avatar} 
            alt={patient.name}
            className={styles.avatarCompact}
          />
        )}
        <div className={styles.compactDetails}>
          <h4 className={styles.nameCompact}>{patient.name}</h4>
          <div className={styles.compactMeta}>
            <span className={styles.age}>
              {getGenderIcon(patient.gender)} {patient.age} anos
            </span>
            <span className={`${styles.riskBadge} ${riskInfo.className}`}>
              {riskInfo.icon} {riskInfo.label}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.patientInfo} ${className}`}>
      {/* Header */}
      <div className={styles.header}>
        {showAvatar && patient.avatar && (
          <img 
            src={patient.avatar} 
            alt={patient.name}
            className={styles.avatar}
          />
        )}
        <div className={styles.headerInfo}>
          <h3 className={styles.name}>{patient.name}</h3>
          <div className={styles.basicInfo}>
            <span className={styles.age}>
              {getGenderIcon(patient.gender)} {formatAge(patient.age, patient.dateOfBirth)}
            </span>
            <span className={styles.bloodType}>
              🩸 {patient.bloodType}
            </span>
            <span className={`${styles.riskBadge} ${riskInfo.className}`}>
              {riskInfo.icon} {riskInfo.label}
            </span>
          </div>
        </div>
      </div>

      {/* Validation Issues */}
      {validationIssues.length > 0 && (
        <div className={styles.validationIssues}>
          <h4 className={styles.issuesTitle}>⚠️ Informações Incompletas:</h4>
          <ul className={styles.issuesList}>
            {validationIssues.map((issue, index) => (
              <li key={index} className={styles.issueItem}>{issue}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Contact Information */}
      {showContactInfo && (
        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>📞 Contato</h4>
          <div className={styles.contactGrid}>
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>Email:</span>
              <span className={styles.contactValue}>{patient.email}</span>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>Telefone:</span>
              <span className={styles.contactValue}>{patient.phone}</span>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>Endereço:</span>
              <span className={styles.contactValue}>
                {patient.address.street}, {patient.address.suite} - {patient.address.city}
              </span>
            </div>
          </div>
          
          {/* Emergency Contact */}
          <div className={styles.emergencyContact}>
            <h5 className={styles.emergencyTitle}>🚨 Contato de Emergência</h5>
            <div className={styles.emergencyInfo}>
              <span className={styles.emergencyName}>
                {patient.emergencyContact.name} ({patient.emergencyContact.relationship})
              </span>
              <span className={styles.emergencyPhone}>
                {patient.emergencyContact.phone}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Medical Information */}
      {showMedicalInfo && (
        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>🏥 Informações Médicas</h4>
          
          {/* Medical Conditions */}
          {patient.medicalHistory.length > 0 && (
            <div className={styles.medicalSection}>
              <h5 className={styles.medicalSubtitle}>Condições Médicas</h5>
              <div className={styles.conditionsList}>
                {patient.medicalHistory.map((condition) => (
                  <div key={condition.id} className={`${styles.conditionItem} ${styles[`severity-${condition.severity}`]}`}>
                    <div className={styles.conditionHeader}>
                      <span className={styles.conditionName}>{condition.name}</span>
                      <span className={`${styles.conditionStatus} ${styles[`status-${condition.status}`]}`}>
                        {condition.status === 'active' ? 'Ativo' : 
                         condition.status === 'resolved' ? 'Resolvido' : 'Monitoramento'}
                      </span>
                    </div>
                    <div className={styles.conditionMeta}>
                      <span className={styles.conditionDate}>
                        Diagnosticado em: {new Date(condition.diagnosedDate).toLocaleDateString('pt-BR')}
                      </span>
                      <span className={`${styles.conditionSeverity} ${styles[`severity-${condition.severity}`]}`}>
                        {condition.severity === 'high' ? 'Alta' : 
                         condition.severity === 'medium' ? 'Média' : 'Baixa'} Severidade
                      </span>
                    </div>
                    {condition.notes && (
                      <p className={styles.conditionNotes}>{condition.notes}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Allergies */}
          {patient.allergies.length > 0 && (
            <div className={styles.medicalSection}>
              <h5 className={styles.medicalSubtitle}>🚫 Alergias</h5>
              <div className={styles.tagsList}>
                {patient.allergies.map((allergy, index) => (
                  <span key={index} className={`${styles.tag} ${styles.allergyTag}`}>
                    {allergy}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Medications */}
          {patient.medications.length > 0 && (
            <div className={styles.medicalSection}>
              <h5 className={styles.medicalSubtitle}>💊 Medicações</h5>
              <div className={styles.tagsList}>
                {patient.medications.map((medication, index) => (
                  <span key={index} className={`${styles.tag} ${styles.medicationTag}`}>
                    {medication}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Last Visit */}
          {patient.lastVisit && (
            <div className={styles.visitInfo}>
              <span className={styles.visitLabel}>Última visita:</span>
              <span className={styles.visitDate}>
                {new Date(patient.lastVisit).toLocaleDateString('pt-BR')}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};