/**
 * Mock Patient Service
 * 
 * Provides realistic mock data for patients with comprehensive medical information
 * for development and testing purposes.
 */

import { Patient, MedicalCondition, EmergencyContact } from '../types/patient';

// Mock data generators
const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
const genders = ['male', 'female'] as const;
const riskLevels = ['low', 'medium', 'high'] as const;

const commonConditions = [
  { name: 'Hipertensão Arterial', severity: 'medium' as const },
  { name: 'Diabetes Tipo 2', severity: 'high' as const },
  { name: 'Colesterol Alto', severity: 'medium' as const },
  { name: 'Arritmia Cardíaca', severity: 'high' as const },
  { name: 'Insuficiência Cardíaca', severity: 'high' as const },
  { name: 'Doença Coronariana', severity: 'high' as const },
  { name: 'Fibrilação Atrial', severity: 'medium' as const },
  { name: 'Angina', severity: 'medium' as const },
];

const commonAllergies = [
  'Penicilina',
  'Aspirina',
  'Iodo',
  'Látex',
  'Frutos do mar',
  'Amendoim',
  'Sulfa',
  'Contraste radiológico',
];

const commonMedications = [
  'Losartana 50mg',
  'Metformina 850mg',
  'Sinvastatina 20mg',
  'AAS 100mg',
  'Enalapril 10mg',
  'Atenolol 25mg',
  'Furosemida 40mg',
  'Digoxina 0,25mg',
  'Carvedilol 6,25mg',
  'Espironolactona 25mg',
];

const brazilianNames = [
  'Ana Silva Santos',
  'Carlos Eduardo Oliveira',
  'Maria José Ferreira',
  'João Pedro Costa',
  'Francisca Almeida',
  'Antonio Carlos Lima',
  'Rosa Maria Souza',
  'José Roberto Pereira',
  'Helena Cristina Rocha',
  'Paulo Henrique Martins',
  'Conceição Aparecida Dias',
  'Luiz Fernando Barbosa',
  'Terezinha de Jesus',
  'Marcos Antonio Silva',
  'Benedita da Conceição',
  'Ricardo José Mendes',
  'Aparecida Gonçalves',
  'Sebastião Rodrigues',
  'Marlene dos Santos',
  'Geraldo Magalhães',
];

const brazilianCities = [
  { city: 'São Paulo', state: 'SP' },
  { city: 'Rio de Janeiro', state: 'RJ' },
  { city: 'Belo Horizonte', state: 'MG' },
  { city: 'Salvador', state: 'BA' },
  { city: 'Fortaleza', state: 'CE' },
  { city: 'Brasília', state: 'DF' },
  { city: 'Curitiba', state: 'PR' },
  { city: 'Recife', state: 'PE' },
  { city: 'Porto Alegre', state: 'RS' },
  { city: 'Manaus', state: 'AM' },
];

const relationships = [
  'Cônjuge',
  'Filho(a)',
  'Pai/Mãe',
  'Irmão(ã)',
  'Primo(a)',
  'Amigo(a)',
  'Vizinho(a)',
];

// Utility functions
const randomChoice = <T>(array: readonly T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

const randomChoices = <T>(array: readonly T[], count: number): T[] => {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

const generateBirthDate = (age: number): string => {
  const today = new Date();
  const birthYear = today.getFullYear() - age;
  const birthMonth = Math.floor(Math.random() * 12) + 1;
  const birthDay = Math.floor(Math.random() * 28) + 1;
  return `${birthYear}-${birthMonth.toString().padStart(2, '0')}-${birthDay.toString().padStart(2, '0')}`;
};

const generatePhone = (): string => {
  const ddd = Math.floor(Math.random() * 89) + 11; // DDDs de 11 a 99
  const number = Math.floor(Math.random() * 900000000) + 100000000;
  return `(${ddd}) ${number.toString().substring(0, 5)}-${number.toString().substring(5)}`;
};

const generateCPF = (): string => {
  const numbers = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10));
  
  // Calculate first digit
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += numbers[i] * (10 - i);
  }
  const firstDigit = ((sum * 10) % 11) % 10;
  numbers.push(firstDigit);
  
  // Calculate second digit
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += numbers[i] * (11 - i);
  }
  const secondDigit = ((sum * 10) % 11) % 10;
  numbers.push(secondDigit);
  
  return numbers.join('').replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
};

const generateMedicalConditions = (): MedicalCondition[] => {
  const conditionCount = Math.floor(Math.random() * 4); // 0-3 conditions
  const selectedConditions = randomChoices(commonConditions, conditionCount);
  
  return selectedConditions.map((condition, index) => ({
    id: `cond_${Date.now()}_${index}`,
    name: condition.name,
    diagnosedDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000 * 5).toISOString().split('T')[0], // Random date in last 5 years
    severity: condition.severity,
    status: randomChoice(['active', 'resolved', 'monitoring'] as const),
    notes: Math.random() > 0.7 ? 'Acompanhamento regular necessário' : undefined,
  }));
};

const generateEmergencyContact = (): EmergencyContact => ({
  name: randomChoice(brazilianNames),
  relationship: randomChoice(relationships),
  phone: generatePhone(),
  email: Math.random() > 0.5 ? `contato${Math.floor(Math.random() * 1000)}@email.com` : undefined,
});

const generateAvatar = (name: string, gender: 'male' | 'female'): string => {
  const seed = name.replace(/\s+/g, '').toLowerCase();
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&gender=${gender}`;
};

/**
 * Generate comprehensive mock patient data
 */
export const generateMockPatients = (count: number = 20): Patient[] => {
  return Array.from({ length: count }, (_, index) => {
    const age = Math.floor(Math.random() * (85 - 25 + 1)) + 25; // Age between 25-85
    const gender = randomChoice(genders);
    const name = randomChoice(brazilianNames);
    const location = randomChoice(brazilianCities);
    const medicalConditions = generateMedicalConditions();
    
    // Determine risk level based on conditions
    const hasHighSeverityCondition = medicalConditions.some(c => c.severity === 'high');
    const hasMediumSeverityCondition = medicalConditions.some(c => c.severity === 'medium');
    
    let riskLevel: 'low' | 'medium' | 'high' = 'low';
    if (hasHighSeverityCondition || age > 70) {
      riskLevel = 'high';
    } else if (hasMediumSeverityCondition || age > 60) {
      riskLevel = 'medium';
    }

    return {
      id: index + 1,
      name,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@email.com`,
      phone: generatePhone(),
      age,
      dateOfBirth: generateBirthDate(age),
      gender,
      bloodType: randomChoice(bloodTypes),
      address: {
        street: `Rua ${Math.floor(Math.random() * 999) + 1}`,
        suite: `Apt ${Math.floor(Math.random() * 200) + 1}`,
        city: `${location.city} - ${location.state}`,
        zipcode: `${Math.floor(Math.random() * 90000) + 10000}-${Math.floor(Math.random() * 900) + 100}`,
        geo: {
          lat: (Math.random() * 180 - 90).toFixed(6),
          lng: (Math.random() * 360 - 180).toFixed(6),
        },
      },
      medicalHistory: medicalConditions,
      emergencyContact: generateEmergencyContact(),
      allergies: randomChoices(commonAllergies, Math.floor(Math.random() * 3)),
      medications: randomChoices(commonMedications, Math.floor(Math.random() * 4)),
      insuranceNumber: Math.random() > 0.3 ? generateCPF() : undefined,
      lastVisit: Math.random() > 0.2 ? new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] : undefined,
      riskLevel,
      avatar: generateAvatar(name, gender),
    };
  });
};

/**
 * Get mock patients with realistic Brazilian data
 */
export const getMockPatients = (): Patient[] => {
  // Check if we have cached mock data
  const cached = localStorage.getItem('mock_patients');
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (error) {
      console.warn('Failed to parse cached mock patients, generating new ones');
    }
  }

  // Generate new mock data
  const mockPatients = generateMockPatients(20);
  
  // Cache the generated data
  try {
    localStorage.setItem('mock_patients', JSON.stringify(mockPatients));
  } catch (error) {
    console.warn('Failed to cache mock patients');
  }

  return mockPatients;
};

/**
 * Reset mock patient data
 */
export const resetMockPatients = (): Patient[] => {
  localStorage.removeItem('mock_patients');
  return getMockPatients();
};

export default {
  generateMockPatients,
  getMockPatients,
  resetMockPatients,
};