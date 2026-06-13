import api from './api';
import { mockPayments } from './mockData';
import type { Payment } from '../types';

export async function fetchAllPayments(): Promise<Payment[]> {
  try {
    const res = await api.get('/payments');
    return res.data.data;
  } catch {
    return mockPayments;
  }
}
