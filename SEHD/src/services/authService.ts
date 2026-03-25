import { LoginCredentials, AuthResponse } from '../types';
import { LOCAL_STORAGE_KEYS } from '../utils/constants';
import { mockAuthResponse, simulateDelay } from '../api/mockData';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Simulate network delay
    await simulateDelay(800);

    // Basic validation
    if (!credentials.loginId || !credentials.password) {
      throw new Error('Login ID and Password are required');
    }

    if (credentials.loginId.length < 3) {
      throw new Error('Invalid Login ID');
    }

    // Mock authentication - any credentials work
    const response = mockAuthResponse(credentials.loginId);

    // Store token and user in localStorage
    localStorage.setItem(LOCAL_STORAGE_KEYS.TOKEN, response.token);
    localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(response.user));

    return response;
  },

  async logout(): Promise<void> {
    await simulateDelay(200);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.TOKEN);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.USER);
  },

  async refreshToken(): Promise<string | null> {
    const token = localStorage.getItem(LOCAL_STORAGE_KEYS.TOKEN);
    if (!token) return null;

    await simulateDelay(300);
    // In real app, call refresh endpoint
    return token;
  },
};
