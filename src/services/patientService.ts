import { Patient, JSONPlaceholderUser } from '../types/patient';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Transform JSONPlaceholder user data to Patient interface
 */
const transformUserToPatient = (user: JSONPlaceholderUser): Patient => {
  // Generate a random age between 25 and 80 for simulation
  const age = Math.floor(Math.random() * (80 - 25 + 1)) + 25;
  
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    age,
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
    medicalHistory: [], // Empty for simulation
  };
};

/**
 * Fetch all patients from JSONPlaceholder API
 */
export const fetchPatients = async (): Promise<Patient[]> => {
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
 * Fetch a single patient by ID from JSONPlaceholder API
 */
export const fetchPatientById = async (id: number): Promise<Patient> => {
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

export default {
  fetchPatients,
  fetchPatientById,
  fetchPatientsWithDelay,
};