import React, { useEffect, useState, useCallback } from 'react';
import { usePatientsWithCRUD } from '../hooks/usePatientsWithCRUD';
import { PatientCard } from '../components/PatientCard';
import { DataTable, Column } from '../components/DataTable';
import { PatientInfo } from '../components/PatientInfo';
import { PatientForm } from '../components/PatientForm';
import { PatientStats } from '../components/PatientStats';
import { Patient } from '../types/patient';
import styles from '../styles/Patients.module.css';

type ViewMode = 'table' | 'cards';

/**
 * Patients page component
 * Displays list of patients with loading states and error handling
 */
export const Patients: React.FC = () => {
  const {
    loading,
    error,
    loadPatients,
    clearError,
    hasPatients,
    getTotalPatients,
    createPatient,
    updatePatient,
    deletePatient,
    searchPatients,
    getPatientsStats,
  } = usePatientsWithCRUD();

  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [modalMode, setModalMode] = useState<'view' | 'edit' | 'create'>('view');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showStats, setShowStats] = useState(false);

  // Load patients on component mount
  useEffect(() => {
    loadPatients();
  }, [loadPatients]);

  // Filter patients based on search term
  const filteredPatients = useCallback(() => {
    return searchPatients(searchTerm);
  }, [searchPatients, searchTerm]);

  const handlePatientClick = useCallback((patient: Patient) => {
    setSelectedPatient(patient);
    setShowPatientModal(true);
  }, []);

  const handleRetry = useCallback(() => {
    clearError();
    loadPatients();
  }, [clearError, loadPatients]);

  const handleAddPatient = useCallback(() => {
    setSelectedPatient(null);
    setModalMode('create');
    setShowPatientModal(true);
  }, []);

  const handleEditPatient = useCallback((patient: Patient) => {
    setSelectedPatient(patient);
    setModalMode('edit');
    setShowPatientModal(true);
  }, []);

  const handleDeletePatient = useCallback(async (patient: Patient) => {
    if (window.confirm(`Tem certeza que deseja excluir o paciente ${patient.name}?`)) {
      try {
        await deletePatient(patient.id);
      } catch (error) {
        alert('Erro ao excluir paciente. Tente novamente.');
      }
    }
  }, [deletePatient]);

  const handleViewPatient = useCallback((patient: Patient) => {
    setSelectedPatient(patient);
    setModalMode('view');
    setShowPatientModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowPatientModal(false);
    setSelectedPatient(null);
    setModalMode('view');
    setIsSubmitting(false);
  }, []);

  const handleFormSubmit = useCallback(async (formData: any) => {
    setIsSubmitting(true);
    try {
      if (modalMode === 'create') {
        await createPatient(formData);
      } else if (modalMode === 'edit' && selectedPatient) {
        await updatePatient(selectedPatient.id, formData);
      }
      
      handleCloseModal();
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Erro ao salvar paciente: ' + (error instanceof Error ? error.message : 'Erro desconhecido'));
    } finally {
      setIsSubmitting(false);
    }
  }, [modalMode, selectedPatient, createPatient, updatePatient, handleCloseModal]);

  // Define table columns
  const columns: Column<Patient>[] = [
    {
      key: 'name',
      title: 'Nome',
      sortable: true,
      render: (value, record) => (
        <div className={styles.patientNameCell}>
          <div className={styles.patientAvatar}>
            {record.name.split(' ').map(n => n.charAt(0)).slice(0, 2).join('').toUpperCase()}
          </div>
          <div className={styles.patientNameInfo}>
            <span className={styles.patientName}>{value}</span>
            <span className={styles.patientId}>#{record.id.toString().padStart(3, '0')}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'age',
      title: 'Idade',
      sortable: true,
      align: 'center',
      render: (value, record) => (
        <div className={styles.ageCell}>
          <span className={styles.age}>{value} anos</span>
          <span className={styles.gender}>
            {record.gender === 'male' ? '👨' : record.gender === 'female' ? '👩' : '👤'}
          </span>
        </div>
      ),
    },
    {
      key: 'bloodType',
      title: 'Tipo Sanguíneo',
      align: 'center',
      render: (value) => (
        <span className={styles.bloodType}>🩸 {value}</span>
      ),
    },
    {
      key: 'riskLevel',
      title: 'Nível de Risco',
      align: 'center',
      render: (value) => {
        const riskInfo = {
          high: { label: 'Alto', className: styles.riskHigh, icon: '🔴' },
          medium: { label: 'Médio', className: styles.riskMedium, icon: '🟡' },
          low: { label: 'Baixo', className: styles.riskLow, icon: '🟢' },
        }[value as 'high' | 'medium' | 'low'] || { label: 'N/A', className: styles.riskUnknown, icon: '⚪' };
        
        return (
          <span className={`${styles.riskBadge} ${riskInfo.className}`}>
            {riskInfo.icon} {riskInfo.label}
          </span>
        );
      },
    },
    {
      key: 'email',
      title: 'Email',
      render: (value) => (
        <a href={`mailto:${value}`} className={styles.emailLink}>
          {value}
        </a>
      ),
    },
    {
      key: 'phone',
      title: 'Telefone',
      render: (value) => (
        <a href={`tel:${value}`} className={styles.phoneLink}>
          {value}
        </a>
      ),
    },
    {
      key: 'lastVisit',
      title: 'Última Visita',
      sortable: true,
      render: (value) => value ? new Date(value).toLocaleDateString('pt-BR') : 'Nunca',
    },
    {
      key: 'actions',
      title: 'Ações',
      align: 'center',
      render: (_, record) => (
        <div className={styles.actionButtons}>
          <button
            className={`${styles.actionButton} ${styles.viewButton}`}
            onClick={(e) => {
              e.stopPropagation();
              handleViewPatient(record);
            }}
            title="Ver detalhes"
          >
            👁️
          </button>
          <button
            className={`${styles.actionButton} ${styles.editButton}`}
            onClick={(e) => {
              e.stopPropagation();
              handleEditPatient(record);
            }}
            title="Editar"
          >
            ✏️
          </button>
          <button
            className={`${styles.actionButton} ${styles.deleteButton}`}
            onClick={(e) => {
              e.stopPropagation();
              handleDeletePatient(record);
            }}
            title="Excluir"
          >
            🗑️
          </button>
        </div>
      ),
    },
  ];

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
  const displayedPatients = filteredPatients();
  
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleSection}>
          <h1 className={styles.title}>👥 Gestão de Pacientes</h1>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{displayedPatients.length}</span>
              <span className={styles.statLabel}>
                {searchTerm ? 'encontrados' : 'pacientes'}
              </span>
            </div>
            {searchTerm && (
              <div className={styles.statItem}>
                <span className={styles.statNumber}>{getTotalPatients()}</span>
                <span className={styles.statLabel}>total</span>
              </div>
            )}
          </div>
        </div>
        
        <div className={styles.headerActions}>
          <div className={styles.searchContainer}>
            <input
              type="text"
              placeholder="Buscar por nome, email, telefone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
            <span className={styles.searchIcon}>🔍</span>
            {searchTerm && (
              <button
                className={styles.clearSearch}
                onClick={() => setSearchTerm('')}
                title="Limpar busca"
              >
                ✕
              </button>
            )}
          </div>
          
          <div className={styles.actionGroup}>
            <div className={styles.viewToggle}>
              <button
                className={`${styles.viewButton} ${viewMode === 'table' ? styles.active : ''}`}
                onClick={() => setViewMode('table')}
                title="Visualização em tabela"
              >
                📋
              </button>
              <button
                className={`${styles.viewButton} ${viewMode === 'cards' ? styles.active : ''}`}
                onClick={() => setViewMode('cards')}
                title="Visualização em cards"
              >
                🗃️
              </button>
            </div>
            
            <button
              className={`${styles.statsButton} ${showStats ? styles.active : ''}`}
              onClick={() => setShowStats(!showStats)}
              title="Mostrar/ocultar estatísticas"
            >
              📊
            </button>
            
            <button
              className={styles.addButton}
              onClick={handleAddPatient}
            >
              ➕ Adicionar
            </button>
            

          </div>
        </div>
      </div>
      
      {/* Patient Statistics */}
      {showStats && (
        <PatientStats
          stats={getPatientsStats()}
          loading={loading}
        />
      )}
      
      {viewMode === 'table' ? (
        <DataTable
          data={displayedPatients}
          columns={columns}
          loading={loading}
          emptyText="Nenhum paciente encontrado"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: true,
          }}
          onRowClick={handlePatientClick}
          className={styles.patientsTable}
          hoverable
          striped
        />
      ) : (
        <div className={styles.patientGrid}>
          {displayedPatients.map((patient) => (
            <PatientCard
              key={patient.id}
              patient={patient}
              onClick={handlePatientClick}
            />
          ))}
        </div>
      )}
      
      {/* Patient Modal */}
      {showPatientModal && (
        <div className={styles.modal} onClick={handleCloseModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>
                {modalMode === 'create' && 'Novo Paciente'}
                {modalMode === 'edit' && 'Editar Paciente'}
                {modalMode === 'view' && 'Detalhes do Paciente'}
              </h2>
              <div className={styles.modalActions}>
                {modalMode === 'view' && selectedPatient && (
                  <button
                    className={styles.editModalButton}
                    onClick={() => setModalMode('edit')}
                  >
                    ✏️ Editar
                  </button>
                )}
                <button
                  className={styles.closeButton}
                  onClick={handleCloseModal}
                >
                  ✕
                </button>
              </div>
            </div>
            <div className={styles.modalBody}>
              {modalMode === 'view' && selectedPatient ? (
                <PatientInfo
                  patient={selectedPatient}
                  showAvatar
                  showContactInfo
                  showMedicalInfo
                />
              ) : (
                <PatientForm
                  patient={modalMode === 'edit' ? selectedPatient || undefined : undefined}
                  onSubmit={handleFormSubmit}
                  onCancel={handleCloseModal}
                  loading={isSubmitting}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};