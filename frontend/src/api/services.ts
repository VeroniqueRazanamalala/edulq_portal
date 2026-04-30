import client from './client';
import type { Apprentice, Company, Contract, AuthResponse, ApiResponse } from '../types';

export const authService = {
  login: (credentials: any) => client.post<ApiResponse<AuthResponse>>('/auth/login', credentials),
};

export const apprenticeService = {
  list: () => client.get<ApiResponse<Apprentice[]>>('/apprentices'),
  create: (data: Partial<Apprentice>) => client.post<ApiResponse<Apprentice>>('/apprentices', data),
};

export const companyService = {
  list: () => client.get<ApiResponse<Company[]>>('/companies'),
  create: (data: Partial<Company>) => client.post<ApiResponse<Company>>('/companies', data),
};

export const contractService = {
  list: () => client.get<ApiResponse<Contract[]>>('/contracts'),
  get: (id: string) => client.get<ApiResponse<Contract>>(`/contracts/${id}`),
  create: (data: Partial<Contract>) => client.post<ApiResponse<Contract>>('/contracts', data),
  validate: (id: string) => client.post<ApiResponse<void>>(`/contracts/${id}/validate`),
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
