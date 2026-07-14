/* ─────────────────────────────────────────────────────────────
   Types aligned exactly to backend DTOs (Spring snake_case JSON)
   Spring config: spring.jackson.property-naming-strategy=SNAKE_CASE
───────────────────────────────────────────────────────────── */

/** App-level step state machine */
export type Step = 'lookup' | 'payment' | 'success';

/** Fine status values matching the backend FineStatus enum */
export type FineStatus = 'PENDING' | 'PAID' | 'EXPIRED';

/** Payment method values matching the backend PaymentMethod enum */
export type PaymentMethod = 'WEB' | 'MOBILE';

// ── GET /api/categories response item ──────────────────────────
export interface FineCategory {
  id: number;
  category: string;           // e.g. "SPEEDING"
  description: string;        // e.g. "Exceeding speed limit by 25km/h"
  standard_amount: number;    // e.g. 2500.00  (snake_case from backend)
}

// ── POST /api/fines/lookup request ─────────────────────────────
export interface FineLookupRequest {
  referenceNumber: string;    // UUID string
  categoryId: number;         // numeric ID from FineCategory
}

// ── POST /api/fines/lookup response (FineResponse DTO) ─────────
export interface FineResponse {
  reference_number: string;       // UUID
  vehicle_number: string;
  driver_name: string;
  driver_phone: string;
  category: string;               // e.g. "SPEEDING"
  category_description: string;
  officer_name: string;
  officer_badge_number: string;
  district_name: string | null;
  province_name: string | null;
  amount: number;
  status: FineStatus;
  issued_at: string;              // ISO datetime
  due_at: string;                 // ISO datetime
}

// ── POST /api/payments request ──────────────────────────────────
export interface PaymentRequest {
  referenceNumber: string;        // UUID string
  categoryId: number;             // numeric ID
  paymentMethod: PaymentMethod;   // always "WEB" for this portal
}

// ── POST /api/payments response (PaymentResponse DTO) ──────────
export interface PaymentResponse {
  id: number;
  transaction_reference: string;  // UUID — the real transaction ID
  fine_reference_number: string;  // UUID
  driver_name: string;
  category_description: string;
  payment_method: PaymentMethod;
  amount_paid: number;
  paid_at: string;                // ISO datetime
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
  categoryId: number | '';        // '' until a category is selected
}

// ── UI-only field-level errors map ──────────────────────────────
export interface FormErrors {
  [key: string]: string;
}
