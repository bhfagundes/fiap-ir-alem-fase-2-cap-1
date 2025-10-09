import { useContext } from 'react';
import { PatientContext } from '../contexts/PatientContext';
import { Patient } from '../types/patient';

/**
 * Custom hook to consume PatientContext
 * Provides access to patient data and loading states
 */
export const usePatients = () => {
  const context = useContext(PatientContext);

  if (context === undefined) {
    throw new Error('usePatients must be used within a PatientProvider');
  }

  const { state, loadPatients, clearError } = context;

  // Helper functions for easier access to patient data
  const getPatientById = (id: number): Patient | undefined => {
    return state.patients.find(patient => patient.id === id);
  };

  const getPatientsByCity = (city: string): Patient[] => {
    return state.patients.filter(patient => 
      patient.address.city.toLowerCase().includes(city.toLowerCase())
    );
  };

  const getTotalPatients = (): number => {
    return state.patients.length;
  };

  const hasPatients = (): boolean => {
    return state.patients.length > 0;
  };

  const isLoading = (): boolean => {
    return state.loading;
  };

  const hasError = (): boolean => {
    return state.error !== null;
  };

  const getError = (): string | null => {
    return state.error;
  };

  return {
    // State
    state,
    patients: state.patients,
    loading: state.loading,
    error: state.error,
    
    // Actions
    loadPatients,
    clearError,
    
    // Helper functions
    getPatientById,
    getPatientsByCity,
    getTotalPatients,
    hasPatients,
    isLoading,
    hasError,
    getError,
  };
};