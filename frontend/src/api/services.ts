import client from './client';
import type { Apprentice, Company, Contract, AuthResponse, ApiResponse } from '../types';

export const authService = {
  login: (credentials: any) => client.post<ApiResponse<AuthResponse>>('/auth/login', credentials),
};

export const apprenticeService = {
  list: () => client.get<Apprentice[]>('/apprentices'),
  create: (data: Partial<Apprentice>) => client.post<Apprentice>('/apprentices', data),
};

export const companyService = {
  create: (data: Partial<Company>) => client.post<Company>('/companies', data),
  list: () => client.get<Company[]>('/companies'),
};

export const contractService = {
  list: () => client.get<Contract[]>('/contracts'),
  get: (id: string) => client.get<Contract>(`/contracts/${id}`),
  create: (data: Partial<Contract>) => client.post<Contract>('/contracts', data),
  validate: (id: string) => client.post(`/contracts/${id}/validate`),
  getPdfUrl: (id: string) => `${client.defaults.baseURL}/contracts/${id}/pdf`,
  downloadPdf: async (id: string, filename: string) => {
    const response = await client.get(`/contracts/${id}/pdf`, {
      responseType: 'blob',
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
  },
};
