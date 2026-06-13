// ============================================
// Domain Types — Traffic Fine Payment System
// ============================================

export type FineStatus = 'PENDING' | 'PAID' | 'EXPIRED';
export type PaymentMethod = 'MOBILE' | 'WEB';
export type Role = 'USER' | 'ADMIN' | 'OFFICER';

export interface User {
  id: string;
  email: string;
  role: Role;
  profile: Profile;
}

export interface Profile {
  id: number;
  fullName: string;
  phoneNumber: string;
  badgeNumber?: string;
}

export interface Province {
  id: number;
  name: string;
  districts: District[];
}

export interface District {
  id: number;
  name: string;
  provinceId: number;
  provinceName: string;
}

export interface FineCategory {
  id: number;
  category: string;
  description: string;
  standardAmount: number;
}

export interface Fine {
  id: number;
  referenceNumber: string;
  licenseNumber: string;
  driver: User;
  category: FineCategory;
  officer: User;
  amount: number;
  status: FineStatus;
  issuedAt: string;
  dueAt: string;
  district?: District;
}

export interface Payment {
  id: number;
  fine: Fine;
  transactionReference: string;
  paymentMethod: PaymentMethod;
  amountPaid: number;
  paidAt: string;
}

// ============================================
// Dashboard / Analytics Types
// ============================================

export interface DashboardStats {
  totalFinesIssued: number;
  totalCollected: number;
  pendingFines: number;
  collectionRate: number;
  totalFinesIssuedChange: number;
  totalCollectedChange: number;
  pendingFinesChange: number;
  collectionRateChange: number;
}

export interface MonthlyCollection {
  month: string;
  collected: number;
  issued: number;
}

export interface CategoryBreakdown {
  category: string;
  count: number;
  amount: number;
  color: string;
}

export interface DistrictCollection {
  district: string;
  province: string;
  totalFines: number;
  totalCollected: number;
  pendingAmount: number;
  collectionRate: number;
}

// ============================================
// API Response Types
// ============================================

export interface ApiResponse<T = unknown> {
  message: string | null;
  success: boolean;
  data: T | null;
  errors: Record<string, string> | null;
}

export interface AuthLoginRequest {
  email: string;
  password: string;
}

// ============================================
// UI Types
// ============================================

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}

export interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  render?: (value: unknown, row: T) => React.ReactNode;
}
