/** Base URL of the Spring Boot backend */
export const API_BASE = 'http://localhost:8080/api';

/** All consumer-facing endpoints */
export const ENDPOINTS = {
  // ── Auth (cookie-based JWT) ──────────────────
  AUTH_REGISTER: `${API_BASE}/auth/register`,
  AUTH_LOGIN:    `${API_BASE}/auth/login`,
  AUTH_LOGOUT:   `${API_BASE}/auth/logout`,

  // ── Public fine & payment endpoints ─────────
  /** GET — list all fine categories */
  CATEGORIES:  `${API_BASE}/categories`,

  /** POST — look up a fine by referenceNumber + categoryId
   *  ⚠️  Backend: currently commented out — needs uncommenting in FineController */
  FINE_LOOKUP: `${API_BASE}/fines/lookup`,

  /** POST — submit a payment (public, no auth) */
  PAYMENT:     `${API_BASE}/payments`,
} as const;
