export type Step = 'lookup' | 'payment' | 'success';

export interface FineInfo {
  referenceNumber: string;
  categoryId: string;
  categoryName: string;
  officerName: string;
  location: string;
  issuedAt: string;
  amount: number;
  status: 'PENDING' | 'PAID';
}

export interface LookupForm {
  referenceNumber: string;
  categoryId: string;
}

export interface PaymentForm {
  cardHolder: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

export interface FormErrors {
  [key: string]: string;
}
