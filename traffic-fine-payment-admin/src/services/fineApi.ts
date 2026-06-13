import api from './api';
import { mockFines } from './mockData';
import type { Fine } from '../types';

export async function fetchAllFines(): Promise<Fine[]> {
  try {
    const res = await api.get('/fines');
    return res.data.data;
  } catch {
    return mockFines;
  }
}

export async function fetchFineById(id: number): Promise<Fine | null> {
  try {
    const res = await api.get(`/fines/${id}`);
    return res.data.data;
  } catch {
    return mockFines.find((f) => f.id === id) || null;
  }
}
