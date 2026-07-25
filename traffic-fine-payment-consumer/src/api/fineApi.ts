import { ENDPOINTS } from '../constants/api.constants';
import type {
  FineCategory,
  FineResponse,
  PaymentResponse,
} from '../types/fine.types';

/** Raw ApiResponse shape from backend */
interface BackendResponse<T> {
  success: boolean;
  message?: string | null;
  data?: T;
  errors?: Record<string, string>;
}

/**
 * Shared fetch wrapper — parses JSON, surfaces backend error messages cleanly.
 * Sends cookies with every request (credentials: 'include') so the HttpOnly
 * JWT cookie set by the backend auth endpoints is forwarded correctly.
 */
async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  let res: Response;

  try {
    res = await fetch(url, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
  } catch (networkErr) {
    // Fetch itself failed (e.g. backend not running, CORS preflight blocked)
    throw new Error('Cannot reach the server. Make sure the backend is running on http://localhost:8080.');
  }

  // Parse JSON body
  let json: BackendResponse<T>;
  try {
    json = await res.json();
  } catch {
    throw new Error(`Server returned an unexpected response (HTTP ${res.status}).`);
  }

  if (!res.ok || !json.success) {
    throw new Error(json.message ?? `Request failed with status ${res.status}.`);
  }

  // data can legitimately be an empty array []
  return json.data as T;
}

// ────────────────────────────────────────────────────────────────
//  Public API functions (consumer portal — no auth required)
// ────────────────────────────────────────────────────────────────

/**
 * GET /api/categories
 * Returns all fine categories for populating the category dropdown.
 */
export async function getCategories(): Promise<FineCategory[]> {
  const result = await apiFetch<FineCategory[]>(ENDPOINTS.CATEGORIES);
  // Ensure we always return an array even if data is null/undefined
  return Array.isArray(result) ? result : [];
}

/**
 * POST /api/fines/lookup
 * Looks up a fine by its UUID reference number + numeric category ID.
 * Field names are snake_case because the backend uses
 * spring.jackson.property-naming-strategy=SNAKE_CASE for both read & write.
 *
 * @param referenceNumber - UUID string from the fine sheet
 * @param categoryId      - numeric ID of the selected category
 */
export async function lookupFine(
  referenceNumber: string,
  categoryId: number,
): Promise<FineResponse> {
  return apiFetch<FineResponse>(ENDPOINTS.FINE_LOOKUP, {
    method: 'POST',
    body: JSON.stringify({
      reference_number: referenceNumber,
      category_id: categoryId,
    }),
  });
}

/**
 * POST /api/payments
 * Submits a payment for the given fine. Amount is derived server-side —
 * never trusted from the client (security by design).
 * Field names are snake_case for the same reason as lookupFine above.
 *
 * @param referenceNumber - UUID string of the fine
 * @param categoryId      - numeric ID of the fine category
 */
export async function processPayment(
  referenceNumber: string,
  categoryId: number,
): Promise<PaymentResponse> {
  return apiFetch<PaymentResponse>(ENDPOINTS.PAYMENT, {
    method: 'POST',
    body: JSON.stringify({
      reference_number: referenceNumber,
      category_id: categoryId,
      payment_method: 'WEB',
    }),
  });
}
