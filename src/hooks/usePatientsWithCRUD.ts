import { useState, useCallback } from 'react';
import { usePatients } from './usePatients';
import { Patient } from '../types/patient';

interface PatientFormData {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  bloodType: string;
  riskLevel: 'low' | 'medium' | 'high';
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  allergies: string[];
  medications: string[];
  medicalHistory: Array<{
    name: string;
    severity: 'low' | 'medium' | 'high';
    status: 'active' | 'resolved' | 'monitoring';
    diagnosedDate: string;
    notes?: string;
  }>;
}

export const usePatientsWithCRUD = () => {
  const patientsHook = usePatients();
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Calculate age from date of birth
  const calculateAge = useCallback((dateOfBirth: string): number => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }, []);

  // Generate unique ID (in real app, this would come from the backend)
  const generateId = useCallback((): number => {
    const existingIds = patientsHook.patients.map(p => p.id);
    const maxId = existingIds.length > 0 ? Math.max(...existingIds) : 0;
    return maxId + 1;
  }, [patientsHook.patients]);

  // Create patient
  const createPatient = useCallback(async (formData: PatientFormData): Promise<Patient> => {
    setIsCreating(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newPatient: Patient = {
        id: generateId(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        age: calculateAge(formData.dateOfBirth),
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        bloodType: formData.bloodType as 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-',
        riskLevel: formData.riskLevel,
        address: {
          ...formData.address,
          geo: { lat: '0', lng: '0' }, // Default geo coordinates
        },
        emergencyContact: formData.emergencyContact,
        allergies: formData.allergies,
        medications: formData.medications,
        medicalHistory: formData.medicalHistory.map((item, index) => ({
          id: `${generateId()}-${index}`,
          ...item,
        })),
        lastVisit: undefined, // New patient hasn't visited yet
        avatar: undefined, // Could be generated or uploaded
      };

      // Add the new patient to localStorage
      const currentPatients = patientsHook.patients;
      const updatedPatients = [...currentPatients, newPatient];
      
      // Update localStorage
      localStorage.setItem('mock_patients', JSON.stringify(updatedPatients));
      
      // Reload patients to get the updated list
      await patientsHook.loadPatients();
      
      return newPatient;
    } catch (error) {
      console.error('Error creating patient:', error);
      throw new Error('Falha ao criar paciente. Tente novamente.');
    } finally {
      setIsCreating(false);
    }
  }, [generateId, calculateAge, patientsHook.loadPatients, patientsHook.patients]);

  // Update patient
  const updatePatient = useCallback(async (patientId: number, formData: PatientFormData): Promise<Patient> => {
    setIsUpdating(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const existingPatient = patientsHook.patients.find(p => p.id === patientId);
      if (!existingPatient) {
        throw new Error('Paciente não encontrado');
      }

      const updatedPatient: Patient = {
        ...existingPatient,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        age: calculateAge(formData.dateOfBirth),
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        bloodType: formData.bloodType as 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-',
        riskLevel: formData.riskLevel,
        address: {
          ...formData.address,
          geo: existingPatient.address.geo, // Keep existing geo coordinates
        },
        emergencyContact: formData.emergencyContact,
        allergies: formData.allergies,
        medications: formData.medications,
        medicalHistory: formData.medicalHistory.map((item, index) => ({
          id: (item as any).id || `${patientId}-${index}`,
          ...item,
        })),
      };

      // Update the patient in localStorage
      const currentPatients = patientsHook.patients;
      const updatedPatients = currentPatients.map(p => 
        p.id === patientId ? updatedPatient : p
      );
      
      // Update localStorage
      localStorage.setItem('mock_patients', JSON.stringify(updatedPatients));
      
      // Reload patients to get the updated list
      await patientsHook.loadPatients();
      
      return updatedPatient;
    } catch (error) {
      console.error('Error updating patient:', error);
      throw new Error('Falha ao atualizar paciente. Tente novamente.');
    } finally {
      setIsUpdating(false);
    }
  }, [patientsHook.patients, patientsHook.loadPatients, calculateAge]);

  // Delete patient
  const deletePatient = useCallback(async (patientId: number): Promise<void> => {
    setIsDeleting(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const existingPatient = patientsHook.patients.find(p => p.id === patientId);
      if (!existingPatient) {
        throw new Error('Paciente não encontrado');
      }

      // Remove the patient from localStorage
      const currentPatients = patientsHook.patients;
      const updatedPatients = currentPatients.filter(p => p.id !== patientId);
      
      // Update localStorage
      localStorage.setItem('mock_patients', JSON.stringify(updatedPatients));
      
      // Reload patients to get the updated list
      await patientsHook.loadPatients();
      
    } catch (error) {
      console.error('Error deleting patient:', error);
      throw new Error('Falha ao excluir paciente. Tente novamente.');
    } finally {
      setIsDeleting(false);
    }
  }, [patientsHook.patients, patientsHook.loadPatients]);

  // Get patient by ID
  const getPatientById = useCallback((patientId: number): Patient | undefined => {
    return patientsHook.patients.find(p => p.id === patientId);
  }, [patientsHook.patients]);

  // Search patients
  const searchPatients = useCallback((searchTerm: string): Patient[] => {
    if (!searchTerm.trim()) {
      return patientsHook.patients;
    }
    
    const term = searchTerm.toLowerCase();
    return patientsHook.patients.filter(patient => 
      patient.name.toLowerCase().includes(term) ||
      patient.email.toLowerCase().includes(term) ||
      patient.phone.includes(term) ||
      patient.bloodType.toLowerCase().includes(term) ||
      patient.address.city.toLowerCase().includes(term) ||
      patient.allergies.some(allergy => allergy.toLowerCase().includes(term)) ||
      patient.medications.some(medication => medication.toLowerCase().includes(term))
    );
  }, [patientsHook.patients]);

  // Filter patients by risk level
  const filterPatientsByRisk = useCallback((riskLevel: 'low' | 'medium' | 'high'): Patient[] => {
    return patientsHook.patients.filter(patient => patient.riskLevel === riskLevel);
  }, [patientsHook.patients]);

  // Get patients statistics
  const getPatientsStats = useCallback(() => {
    const total = patientsHook.patients.length;
    const riskStats = {
      low: patientsHook.patients.filter(p => p.riskLevel === 'low').length,
      medium: patientsHook.patients.filter(p => p.riskLevel === 'medium').length,
      high: patientsHook.patients.filter(p => p.riskLevel === 'high').length,
    };
    
    const genderStats = {
      male: patientsHook.patients.filter(p => p.gender === 'male').length,
      female: patientsHook.patients.filter(p => p.gender === 'female').length,
      other: patientsHook.patients.filter(p => p.gender === 'other').length,
    };

    const ageGroups = {
      children: patientsHook.patients.filter(p => p.age < 18).length,
      adults: patientsHook.patients.filter(p => p.age >= 18 && p.age < 65).length,
      seniors: patientsHook.patients.filter(p => p.age >= 65).length,
    };

    return {
      total,
      riskStats,
      genderStats,
      ageGroups,
    };
  }, [patientsHook.patients]);

  return {
    // Original hook properties
    ...patientsHook,
    
    // CRUD operations
    createPatient,
    updatePatient,
    deletePatient,
    
    // Loading states
    isCreating,
    isUpdating,
    isDeleting,
    
    // Utility functions
    getPatientById,
    searchPatients,
    filterPatientsByRisk,
    getPatientsStats,
  };
};