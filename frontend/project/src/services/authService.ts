import { api, attachToken } from './api';

interface LoginPayload {
  email: string;
  password: string;
}

interface SignUpPayload {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  address: string;
}

interface User {
  id: string;
  email: string;
  access_token: string;
}

export const authService = {
  login: async (payload: LoginPayload): Promise<User> => {
    const response = await api.post('/auth/login', payload);
    const userData: User = response.data;
    attachToken(userData.access_token);
    localStorage.setItem('user', JSON.stringify(userData));
    return userData;
  },

  signup: async (payload: SignUpPayload): Promise<User> => {
    await api.post('/auth/register', payload);
    return await authService.login({ email: payload.email, password: payload.password });
  },

  logout: () => {
    localStorage.removeItem('user');
    attachToken(); // remove token
  },

  getCurrentUser: (): User | null => {
    const stored = localStorage.getItem('user');
    if (stored) return JSON.parse(stored);
    return null;
  },
};
