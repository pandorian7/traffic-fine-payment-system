/* ─────────────────────────────────────────────────────────────
   Types aligned exactly to backend DTOs
───────────────────────────────────────────────────────────── */

/** App-level page navigation */
export type Page = 'home' | 'login' | 'register';

/** App-level payment step state machine */
export type Step = 'lookup' | 'payment' | 'success';

/** Fine status values matching the backend FineStatus enum */
export type FineStatus = 'PENDING' | 'PAID' | 'EXPIRED';

/** Payment method values matching the backend PaymentMethod enum */
export type PaymentMethod = 'WEB' | 'MOBILE';

// ── Auth types ──────────────────────────────────────────────────

/** Logged-in user info stored in context */
export interface AuthUser {
  email: string;
  fullName: string;
}

/** POST /api/auth/register request */
export interface RegisterRequest {
  fullName: string;
  email: string;
  phoneNumber: string;   // Sri Lankan format: +94XXXXXXXXX or 07XXXXXXXX
  licenseNumber: string; // Driving licence, e.g. B1234567
  nic: string;           // 9 digits + V/X, or 12 digits
  password?: string;
  badgeNumber?: string;
}

/** POST /api/auth/login request */
export interface LoginRequest {
  email: string;
  password: string;
}

// ── GET /api/categories response item ──────────────────────────
export interface FineCategory {
  id: number;
  category: string;           // e.g. "SPEEDING"
  description: string;        // e.g. "Exceeding speed limit"
  standard_amount: number;    // snake_case from Spring Jackson config
}

// ── POST /api/fines/lookup request ─────────────────────────────
export interface FineLookupRequest {
  reference_number: string;   // UUID string — snake_case on the wire
  category_id: number;
}

// ── POST /api/fines/lookup response (FineResponse DTO) ─────────
export interface FineResponse {
  reference_number: string;
  vehicle_number: string;
  driver_name: string;
  driver_phone: string;
  driver_license_number?: string;
  category: string;
  category_description: string;
  officer_name: string;
  officer_badge_number: string;
  district_name: string | null;
  province_name: string | null;
  amount: number;
  status: FineStatus;
  issued_at: string;
  due_at: string;
}

// ── POST /api/payments request ──────────────────────────────────
export interface PaymentRequest {
  reference_number: string;   // snake_case on the wire
  category_id: number;
  payment_method: PaymentMethod;
}

// ── POST /api/payments response (PaymentResponse DTO) ──────────
export interface PaymentResponse {
  id: number;
  transaction_reference: string;
  fine_reference_number: string;
  driver_name: string;
  category_description: string;
  payment_method: PaymentMethod;
  amount_paid: number;
  paid_at: string;
}

// ── Generic backend ApiResponse wrapper ────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  data: T;
}

// ── UI-only form state (lookup step) ───────────────────────────
export interface LookupFormState {
  referenceNumber: string;
  categoryId: number | '';
}

// ── UI-only field-level errors map ─────────────────────────────
export interface FormErrors {
  [key: string]: string;
}
