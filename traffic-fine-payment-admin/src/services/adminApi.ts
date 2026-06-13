import api from './api';
import { mockDashboardStats, mockDistrictCollections } from './mockData';
import type { DashboardStats, DistrictCollection } from '../types';

export async function fetchDashboardStats(): Promise<DashboardStats> {
  try {
    const res = await api.get('/admin/dashboard/stats');
    return res.data.data;
  } catch {
    return mockDashboardStats;
  }
}

export async function fetchDistrictCollections(): Promise<DistrictCollection[]> {
  try {
    const res = await api.get('/admin/dashboard/district-collections');
    return res.data.data;
  } catch {
    return mockDistrictCollections;
  }
}
