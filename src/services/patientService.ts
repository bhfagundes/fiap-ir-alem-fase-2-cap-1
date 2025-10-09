import { Patient, JSONPlaceholderUser } from '../types/patient';
import { getMockPatients, resetMockPatients } from './mockPatientService';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';
const USE_MOCK_DATA = true; // Toggle to use mock data instead of JSONPlaceholder

/**
 * Transform JSONPlaceholder user data to Patient interface
 */
const transformUserToPatient = (user: JSONPlaceholderUser): Patient => {
  // Generate a random age between 25 and 80 for simulation
  const age = Math.floor(Math.random() * (80 - 25 + 1)) + 25;
  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
  const genders = ['male', 'female'] as const;
  
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    age,
    dateOfBirth: new Date(Date.now() - age * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    gender: genders[Math.floor(Math.random() * genders.length)],
    bloodType: bloodTypes[Math.floor(Math.random() * bloodTypes.length)],
    address: {
      street: user.address.street,
      suite: user.address.suite,
      city: user.address.city,
      zipcode: user.address.zipcode,
      geo: {
        lat: user.address.geo.lat,
        lng: user.address.geo.lng,
      },
    },
    medicalHistory: [],
    emergencyContact: {
      name: 'Contato de Emergência',
      relationship: 'Familiar',
      phone: '(11) 99999-9999',
    },
    allergies: [],
    medications: [],
    riskLevel: 'low',
  };
};

/**
 * Fetch all patients - uses mock data or JSONPlaceholder API
 */
export const fetchPatients = async (): Promise<Patient[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  if (USE_MOCK_DATA) {
    try {
      return getMockPatients();
    } catch (error) {
      console.error('Failed to get mock patients:', error);
      throw new Error('Failed to fetch patients from mock service');
    }
  }

  try {
    const response = await fetch(`${API_BASE_URL}/users`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const users: JSONPlaceholderUser[] = await response.json();
    
    // Transform API response to Patient interface
    return users.map(transformUserToPatient);
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch patients: ${error.message}`);
    }
    throw new Error('Failed to fetch patients: Unknown error');
  }
};

/**
 * Fetch a single patient by ID
 */
export const fetchPatientById = async (id: number): Promise<Patient> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  if (USE_MOCK_DATA) {
    try {
      const patients = getMockPatients();
      const patient = patients.find(p => p.id === id);
      
      if (!patient) {
        throw new Error(`Patient with ID ${id} not found`);
      }
      
      return patient;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to fetch patient from mock service');
    }
  }

  try {
    const response = await fetch(`${API_BASE_URL}/users/${id}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`Patient with ID ${id} not found`);
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const user: JSONPlaceholderUser = await response.json();
    
    return transformUserToPatient(user);
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch patient: ${error.message}`);
    }
    throw new Error('Failed to fetch patient: Unknown error');
  }
};

/**
 * Mock function to simulate network delay for better UX testing
 */
export const fetchPatientsWithDelay = async (delay: number = 1000): Promise<Patient[]> => {
  await new Promise(resolve => setTimeout(resolve, delay));
  return fetchPatients();
};

/**
 * Reset mock patient data (for development/testing)
 */
export const resetPatientData = async (): Promise<Patient[]> => {
  if (USE_MOCK_DATA) {
    return resetMockPatients();
  }
  throw new Error('Reset is only available with mock data');
};

export default {
  fetchPatients,
  fetchPatientById,
  fetchPatientsWithDelay,
  resetPatientData,
};