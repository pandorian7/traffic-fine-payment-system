import api from './api';
import { mockFineCategories } from './mockData';
import type { FineCategory } from '../types';

export async function fetchAllCategories(): Promise<FineCategory[]> {
  try {
    const res = await api.get('/categories');
    return res.data.data;
  } catch {
    return mockFineCategories;
  }
}
