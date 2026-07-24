import api from './api';
import type { FineCategory } from '../types';

/* eslint-disable @typescript-eslint/no-explicit-any */

export async function fetchAllCategories(): Promise<FineCategory[]> {
  const res = await api.get('/categories');
  const data: any[] = res.data?.data ?? [];
  return data.map((raw: any) => ({
    id: raw.id ?? 0,
    category: raw.category ?? '',
    description: raw.description ?? '',
    standardAmount: raw.standard_amount ?? 0,
  }));
}
