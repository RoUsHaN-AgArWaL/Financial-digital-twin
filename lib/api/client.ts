/**
 * API Client for connecting to the main backend
 */

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
const API_BASE = `${BACKEND_URL}/api/v1`;

export class ApiClient {
  private static getAuthHeaders(): HeadersInit {
    const token = typeof window !== 'undefined' 
      ? localStorage.getItem('auth_token') 
      : null;
    
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  static async get(endpoint: string) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'GET',
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  static async post(endpoint: string, data: any) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(error.message || `API Error: ${response.status}`);
    }

    return response.json();
  }

  static async put(endpoint: string, data: any) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'PUT',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  static async delete(endpoint: string) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }
}

// Convenience functions for common endpoints
export const authApi = {
  register: (data: { email: string; password: string; firstName: string; lastName: string }) =>
    ApiClient.post('/auth/register', data),
  
  login: (data: { email: string; password: string }) =>
    ApiClient.post('/auth/login', data),
  
  getProfile: () =>
    ApiClient.get('/auth/profile'),
};

export const digitalTwinApi = {
  create: (data: any) =>
    ApiClient.post('/digital-twins', data),
  
  list: () =>
    ApiClient.get('/digital-twins'),
  
  get: (id: string) =>
    ApiClient.get(`/digital-twins/${id}`),
  
  update: (id: string, data: any) =>
    ApiClient.put(`/digital-twins/${id}`, data),
  
  delete: (id: string) =>
    ApiClient.delete(`/digital-twins/${id}`),
  
  getRecommendations: (id: string) =>
    ApiClient.get(`/digital-twins/${id}/recommendations`),
};

export const calculatorApi = {
  compoundInterest: (data: any) =>
    ApiClient.post('/calculators/compound-interest', data),
  
  loanPayment: (data: any) =>
    ApiClient.post('/calculators/loan-payment', data),
  
  retirementSavings: (data: any) =>
    ApiClient.post('/calculators/retirement-savings', data),
  
  debtPayoff: (data: any) =>
    ApiClient.post('/calculators/debt-payoff', data),
  
  netWorth: (data: any) =>
    ApiClient.post('/calculators/net-worth', data),
  
  savingsRate: (data: any) =>
    ApiClient.post('/calculators/savings-rate', data),
};

export const riskProfilingApi = {
  assess: (data: any) =>
    ApiClient.post('/risk-profiling/assess', data),
  
  recommendAllocation: (data: { riskProfile: any }) =>
    ApiClient.post('/risk-profiling/recommend-allocation', data),
  
  validateAllocation: (data: { allocation: any }) =>
    ApiClient.post('/risk-profiling/validate-allocation', data),
};
