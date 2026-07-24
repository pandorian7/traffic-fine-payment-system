import api from './api';
import type { Fine } from '../types';

/* eslint-disable @typescript-eslint/no-explicit-any */

// Map flat snake_case backend response → nested Fine shape for UI
function transformFine(raw: any, index: number): Fine {
  return {
    id: index + 1,
    referenceNumber: raw.reference_number ?? '',
    vehicleNumber: raw.vehicle_number ?? '',
    driver: {
      id: `driver-${index}`,
      email: '',
      role: 'USER',
      profile: {
        id: index,
        fullName: raw.driver_name ?? '',
        phoneNumber: raw.driver_phone ?? '',
      },
    },
    category: {
      id: index,
      category: raw.category ?? '',
      description: raw.category_description ?? '',
      standardAmount: raw.amount ?? 0,
    },
    officer: {
      id: `officer-${index}`,
      email: '',
      role: 'OFFICER',
      profile: {
        id: 100 + index,
        fullName: raw.officer_name ?? '',
        phoneNumber: '',
        badgeNumber: raw.officer_badge_number ?? '',
      },
    },
    amount: raw.amount ?? 0,
    status: raw.status ?? 'PENDING',
    issuedAt: raw.issued_at ?? '',
    dueAt: raw.due_at ?? '',
    districtName: raw.district_name ?? '',
    provinceName: raw.province_name ?? '',
  };
}

export async function fetchAllFines(): Promise<Fine[]> {
  const res = await api.get('/fines/all');
  const data: any[] = res.data?.data ?? [];
  return data.map(transformFine);
}

export async function fetchFineById(id: number): Promise<Fine | null> {
  const fines = await fetchAllFines();
  return fines.find((f) => f.id === id) || null;
}
