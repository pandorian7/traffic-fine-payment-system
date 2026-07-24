import React, { useState } from 'react';
import type { FormErrors } from '../../types/fine.types';
import { useAuth } from '../../hooks/useAuth';
import './AuthPages.css';

interface Props {
  onSuccess: (email: string) => void;
  onGoRegister: () => void;
  successMessage?: string;
}

export default function LoginPage({ onSuccess, onGoRegister, successMessage }: Props) {
  const { login, setUser } = useAuth();

  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors]     = useState<FormErrors>({});
  const [loading, setLoading]   = useState(false);
  const [apiError, setApiError] = useState('');

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!email.trim())                          e.email    = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(email))      e.email    = 'Enter a valid email address.';
    if (!password)                              e.password = 'Password is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setApiError('');
    setLoading(true);

    try {
      await login({ email: email.trim(), password });
      // Store minimal user info locally (no profile endpoint yet)
      setUser({ email: email.trim(), fullName: email.split('@')[0] });
      onSuccess(email.trim());
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card animate-slide-up">

        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo__icon">🚔</div>
          <div>
            <div className="auth-logo__name">TrafficSL</div>
            <div className="auth-logo__sub">Fine Payment Portal</div>
          </div>
        </div>

        {/* Heading */}
        <div className="auth-heading">
          <h1>Welcome back</h1>
          <p>Sign in to your account to continue</p>
        </div>

        {/* Success banner (from registration) */}
        {successMessage && (
          <div className="auth-success" role="status">
            ✓ {successMessage}
          </div>
        )}

        {/* Error */}
        {apiError && (
          <div className="pay-alert pay-alert--error" role="alert">
            ⚠ {apiError}
          </div>
        )}

        {/* Form */}
        <form className="pay-form" onSubmit={handleSubmit} noValidate>
          <div className="pay-field">
            <label className="pay-label" htmlFor="login-email">
              Email address <span>*</span>
            </label>
            <input
              id="login-email"
              type="email"
              className={`pay-input ${errors.email ? 'pay-input--error' : ''}`}
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={loading}
              autoComplete="email"
            />
            {errors.email && <span className="pay-error-text">{errors.email}</span>}
          </div>

          <div className="pay-field">
            <label className="pay-label" htmlFor="login-password">
              Password <span>*</span>
            </label>
            <input
              id="login-password"
              type="password"
              className={`pay-input ${errors.password ? 'pay-input--error' : ''}`}
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              disabled={loading}
              autoComplete="current-password"
            />
            {errors.password && <span className="pay-error-text">{errors.password}</span>}
          </div>

          <button id="login-submit" type="submit" className="pay-btn" disabled={loading}>
            {loading && <span className="pay-btn__spinner" />}
            {loading ? 'Signing in…' : 'Sign In →'}
          </button>
        </form>

        {/* Footer links */}
        <div className="auth-footer">
          <span>Don't have an account?</span>
          <button type="button" className="auth-link" onClick={onGoRegister}>
            Register
          </button>
        </div>

      </div>
    </div>
  );
}
