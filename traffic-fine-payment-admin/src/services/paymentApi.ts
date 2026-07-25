import api from './api';
import type { Payment } from '../types';
import { fetchAllFines } from './fineApi';

export async function fetchAllPayments(): Promise<Payment[]> {
  try {
    const fines = await fetchAllFines();
    const paidFines = fines.filter((f) => f.status === 'PAID');
    
    return paidFines.map((fine, index) => ({
      id: index + 1,
      transactionReference: 'TXN-' + fine.referenceNumber.substring(0, 8).toUpperCase(),
      fineReferenceNumber: fine.referenceNumber,
      driverName: fine.driverName,
      vehicleNumber: fine.vehicleNumber || '',
      categoryDescription: fine.categoryDescription || fine.category,
      paymentMethod: 'WEB', // Default fallback
      amountPaid: fine.amount,
      paidAt: fine.dueAt, // Approximate date since FineResponse lacks paidAt
    }));
  } catch (error) {
    console.error('Failed to fetch payments via fines:', error);
    return [];
  }
}
