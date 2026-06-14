import { API_BASE_URL } from '../constants/api.constants';
import type { FineInfo, PaymentForm } from '../types/fine.types';

export const fineApi = {
  lookupFine: async (referenceNumber: string, categoryId: string): Promise<FineInfo> => {
    const res = await fetch(`${API_BASE_URL}/fines/lookup?ref=${referenceNumber}&category=${categoryId}`);
    if (!res.ok) throw new Error('Fine not found');
    return res.json();
  },
  
  processPayment: async (
    referenceNumber: string, 
    categoryId: string, 
    paymentDetails: PaymentForm
  ): Promise<{ transactionId: string }> => {
    const res = await fetch(`${API_BASE_URL}/payments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        referenceNumber,
        categoryId,
        cardHolder: paymentDetails.cardHolder,
        cardNumber: paymentDetails.cardNumber.replace(/\s/g, ''),
        expiry: paymentDetails.expiry,
        cvv: paymentDetails.cvv,
      }),
    });
    if (!res.ok) throw new Error('Payment failed. Please check your card details.');
    return res.json();
  }
};
