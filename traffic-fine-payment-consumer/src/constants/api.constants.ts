/** Base URL of the Spring Boot backend */
export const API_BASE = 'http://localhost:8080/api';

/** All consumer-facing endpoints */
export const ENDPOINTS = {
  /** GET — list all fine categories (public, no auth) */
  CATEGORIES: `${API_BASE}/categories`,

  /** POST — look up a fine by referenceNumber + categoryId (public, no auth)
   *  ⚠️  Backend: currently commented out in FineController.java — needs uncommenting */
  FINE_LOOKUP: `${API_BASE}/fines/lookup`,

  /** POST — submit a payment (public, no auth) */
  PAYMENT: `${API_BASE}/payments`,
} as const;
