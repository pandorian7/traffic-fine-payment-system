import api from './api';
import type { DashboardStats, DistrictCollection } from '../types';

/* eslint-disable @typescript-eslint/no-explicit-any */

export async function fetchDashboardStats(): Promise<DashboardStats> {
  const res = await api.get('/admin/dashboard/stats');
  const d: any = res.data?.data ?? {};
  return {
    totalFinesIssued: d.total_fines_issued ?? 0,
    totalCollected: d.total_collected ?? 0,
    pendingFines: d.pending_fines ?? 0,
    collectionRate: d.collection_rate ?? 0,
    // Backend doesn't provide trend data
    totalFinesIssuedChange: 0,
    totalCollectedChange: 0,
    pendingFinesChange: 0,
    collectionRateChange: 0,
  };
}

export async function fetchDistrictCollections(): Promise<DistrictCollection[]> {
  const res = await api.get('/admin/dashboard/district-collections');
  const data: any[] = res.data?.data ?? [];
  return data.map((d: any) => ({
    district: d.district_name ?? '',
    province: d.province_name ?? '',
    totalFines: d.total_fines ?? 0,
    totalCollected: d.total_collected ?? 0,
    pendingAmount: d.pending_amount ?? 0,
    collectionRate: d.collection_rate ?? 0,
  }));
}
