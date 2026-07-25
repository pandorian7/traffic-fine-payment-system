import { ENDPOINTS } from '../constants/api.constants';
import type { ApiResponse, RegisterRequest, LoginRequest } from '../types/fine.types';

/**
 * Shared fetch wrapper for auth endpoints.
 * Always sends cookies (credentials: 'include') so the backend
 * HttpOnly JWT cookie is set/sent correctly.
 */
async function authFetch(url: string, body: object): Promise<void> {
  const res = await fetch(url, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const json: ApiResponse<unknown> = await res.json();

  if (!res.ok || !json.success) {
    throw new Error(json.message ?? res.statusText ?? 'Request failed.');
  }
}

/**
 * POST /api/auth/register
 * Registers a new driver account.
 * Field names are snake_case because the backend uses
 * spring.jackson.property-naming-strategy=SNAKE_CASE for both read & write.
 */
export async function register(req: RegisterRequest): Promise<void> {
  await authFetch(ENDPOINTS.AUTH_REGISTER, {
    full_name:      req.fullName,
    email:          req.email,
    password:       req.password,
    phone_number:   req.phoneNumber,
    license_number: req.licenseNumber,
    nic:            req.nic,
    badge_number:   req.badgeNumber,
  });
}

/**
 * POST /api/auth/login
 * Authenticates the user. On success, backend sets an HttpOnly
 * 'access_token' cookie that is automatically sent with all subsequent requests.
 */
export async function login(req: LoginRequest): Promise<void> {
  await authFetch(ENDPOINTS.AUTH_LOGIN, req);
}

/**
 * POST /api/auth/logout
 * Clears the access_token cookie server-side.
 */
export async function logout(): Promise<void> {
  await fetch(ENDPOINTS.AUTH_LOGOUT, {
    method: 'POST',
    credentials: 'include',
  });
}
