import { ENDPOINTS } from '../constants/api.constants';
import type {
  FineCategory,
  FineResponse,
  PaymentResponse,
  ApiResponse,
} from '../types/fine.types';

/**
 * Shared fetch wrapper — parses JSON, surfaces backend error messages cleanly.
 * Sends cookies with every request (credentials: 'include') to support
 * the HttpOnly JWT cookie set by the backend auth endpoints.
 */
async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  const json: ApiResponse<T> = await res.json();

  if (!res.ok || !json.success) {
    // Prefer the backend's own error message, fall back to HTTP status text
    throw new Error(json.message ?? res.statusText ?? 'An unexpected error occurred.');
  }

  return json.data;
}

// ────────────────────────────────────────────────────────────────
//  Public API functions (consumer portal — no auth required)
// ────────────────────────────────────────────────────────────────

/**
 * GET /api/categories
 * Returns all fine categories for populating the category dropdown.
 */
export async function getCategories(): Promise<FineCategory[]> {
  return apiFetch<FineCategory[]>(ENDPOINTS.CATEGORIES);
}

/**
 * POST /api/fines/lookup
 * Looks up a fine by its UUID reference number + numeric category ID.
 * ⚠️  Backend endpoint is currently commented out — returns mock data until enabled.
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
    body: JSON.stringify({ referenceNumber, categoryId }),
  });
}

/**
 * POST /api/payments
 * Submits a payment for the given fine. Amount is derived server-side
 * from the fine record — never trusted from the client (security by design).
 *
 * @param referenceNumber - UUID string of the fine
 * @param categoryId      - numeric ID of the fine category (double-checked server-side)
 */
export async function processPayment(
  referenceNumber: string,
  categoryId: number,
): Promise<PaymentResponse> {
  return apiFetch<PaymentResponse>(ENDPOINTS.PAYMENT, {
    method: 'POST',
    body: JSON.stringify({
      referenceNumber,
      categoryId,
      paymentMethod: 'WEB',   // this portal always uses WEB
    }),
  });
}
