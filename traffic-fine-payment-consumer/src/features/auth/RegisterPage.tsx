import React, { useState } from 'react';
import type { FormErrors } from '../../types/fine.types';
import { useAuth } from '../../hooks/useAuth';
import './AuthPages.css';

interface Props {
  onSuccess: () => void;  // go to login after successful registration
  onGoLogin: () => void;
}

export default function RegisterPage({ onSuccess, onGoLogin }: Props) {
  const { register } = useAuth();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    licenseNumber: '',
    nic: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors]     = useState<FormErrors>({});
  const [loading, setLoading]   = useState(false);
  const [apiError, setApiError] = useState('');

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [key]: e.target.value }));

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.fullName.trim())        e.fullName    = 'Full name is required.';
    if (!form.email.trim())           e.email       = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address.';

    // Sri Lankan mobile number: +94XXXXXXXXX or 07XXXXXXXX
    const slPhone = /^(?:\+94|0)?7\d{8}$/;
    if (!form.phoneNumber.trim())     e.phoneNumber = 'Phone number is required.';
    else if (!slPhone.test(form.phoneNumber.trim()))
      e.phoneNumber = 'Enter a valid Sri Lankan mobile number (e.g. 077XXXXXXX).';

    // Sri Lankan driving licence: one letter followed by 7 digits (e.g. B1234567)
    const slLicence = /^[A-Za-z]\d{7}$/;
    if (!form.licenseNumber.trim())   e.licenseNumber = 'Driving licence number is required.';
    else if (!slLicence.test(form.licenseNumber.trim()))
      e.licenseNumber = 'Enter a valid licence number (e.g. B1234567).';

    // NIC: old format 9 digits + V/X, or new format 12 digits
    const slNic = /^(?:\d{9}[VvXx]|\d{12})$/;
    if (!form.nic.trim())             e.nic = 'NIC is required.';
    else if (!slNic.test(form.nic.trim()))
      e.nic = 'Enter a valid NIC (9 digits + V/X, or 12 digits).';

    if (!form.password)               e.password    = 'Password is required.';
    else if (form.password.length < 6) e.password   = 'Password must be at least 6 characters.';
    if (form.password !== form.confirmPassword)
      e.confirmPassword = 'Passwords do not match.';

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setApiError('');
    setLoading(true);

    try {
      let formattedPhone = form.phoneNumber.trim();
      if (formattedPhone.startsWith('0')) {
        formattedPhone = '+94' + formattedPhone.substring(1);
      } else if (formattedPhone.startsWith('7')) {
        formattedPhone = '+94' + formattedPhone;
      }

      await register({
        fullName:      form.fullName.trim(),
        email:         form.email.trim(),
        phoneNumber:   formattedPhone,
        licenseNumber: form.licenseNumber.trim().toUpperCase(),
        nic:           form.nic.trim().toUpperCase(),
        password:      form.password,
      });
      onSuccess(); // go to login page
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card auth-card--wide animate-slide-up">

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
          <h1>Create an account</h1>
          <p>Register to manage your traffic fine payments</p>
        </div>

        {/* Error */}
        {apiError && (
          <div className="pay-alert pay-alert--error" role="alert">
            ⚠ {apiError}
          </div>
        )}

        {/* Form */}
        <form className="pay-form" onSubmit={handleSubmit} noValidate>

          <div className="pay-field">
            <label className="pay-label" htmlFor="reg-name">
              Full Name <span>*</span>
            </label>
            <input
              id="reg-name"
              type="text"
              className={`pay-input ${errors.fullName ? 'pay-input--error' : ''}`}
              placeholder="As on your NIC"
              value={form.fullName}
              onChange={set('fullName')}
              disabled={loading}
              autoComplete="name"
            />
            {errors.fullName && <span className="pay-error-text">{errors.fullName}</span>}
          </div>

          <div className="pay-field">
            <label className="pay-label" htmlFor="reg-email">
              Email address <span>*</span>
            </label>
            <input
              id="reg-email"
              type="email"
              className={`pay-input ${errors.email ? 'pay-input--error' : ''}`}
              placeholder="you@example.com"
              value={form.email}
              onChange={set('email')}
              disabled={loading}
              autoComplete="email"
            />
            {errors.email && <span className="pay-error-text">{errors.email}</span>}
          </div>

          <div className="pay-field">
            <label className="pay-label" htmlFor="reg-phone">
              Mobile Number <span>*</span>
            </label>
            <input
              id="reg-phone"
              type="tel"
              className={`pay-input ${errors.phoneNumber ? 'pay-input--error' : ''}`}
              placeholder="077XXXXXXX or +94XXXXXXXXX"
              value={form.phoneNumber}
              onChange={set('phoneNumber')}
              disabled={loading}
              autoComplete="tel"
            />
            {errors.phoneNumber
              ? <span className="pay-error-text">{errors.phoneNumber}</span>
              : <span className="pay-hint-text">Sri Lankan mobile number format</span>
            }
          </div>

          <div className="pay-field">
            <label className="pay-label" htmlFor="reg-license">
              Driver License Number
            </label>
            <input
              id="reg-license"
              type="text"
              className="pay-input"
              placeholder="Optional"
              value={form.licenseNumber}
              onChange={set('licenseNumber')}
              disabled={loading}
            />
          </div>

          <div className="pay-field__row">
            <div className="pay-field">
              <label className="pay-label" htmlFor="reg-licence">
                Driving Licence No. <span>*</span>
              </label>
              <input
                id="reg-licence"
                type="text"
                className={`pay-input ${errors.licenseNumber ? 'pay-input--error' : ''}`}
                placeholder="B1234567"
                value={form.licenseNumber}
                onChange={set('licenseNumber')}
                disabled={loading}
                autoComplete="off"
              />
              {errors.licenseNumber
                ? <span className="pay-error-text">{errors.licenseNumber}</span>
                : <span className="pay-hint-text">As printed on your licence</span>
              }
            </div>

            <div className="pay-field">
              <label className="pay-label" htmlFor="reg-nic">
                NIC <span>*</span>
              </label>
              <input
                id="reg-nic"
                type="text"
                className={`pay-input ${errors.nic ? 'pay-input--error' : ''}`}
                placeholder="199012345678 or 901234567V"
                value={form.nic}
                onChange={set('nic')}
                disabled={loading}
                autoComplete="off"
              />
              {errors.nic
                ? <span className="pay-error-text">{errors.nic}</span>
                : <span className="pay-hint-text">Old or new NIC format</span>
              }
            </div>
          </div>

          <div className="pay-field__row">
            <div className="pay-field">
              <label className="pay-label" htmlFor="reg-password">
                Password <span>*</span>
              </label>
              <input
                id="reg-password"
                type="password"
                className={`pay-input ${errors.password ? 'pay-input--error' : ''}`}
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={set('password')}
                disabled={loading}
                autoComplete="new-password"
              />
              {errors.password && <span className="pay-error-text">{errors.password}</span>}
            </div>

            <div className="pay-field">
              <label className="pay-label" htmlFor="reg-confirm">
                Confirm Password <span>*</span>
              </label>
              <input
                id="reg-confirm"
                type="password"
                className={`pay-input ${errors.confirmPassword ? 'pay-input--error' : ''}`}
                placeholder="Repeat password"
                value={form.confirmPassword}
                onChange={set('confirmPassword')}
                disabled={loading}
                autoComplete="new-password"
              />
              {errors.confirmPassword && <span className="pay-error-text">{errors.confirmPassword}</span>}
            </div>
          </div>

          <button id="register-submit" type="submit" className="pay-btn" disabled={loading}>
            {loading && <span className="pay-btn__spinner" />}
            {loading ? 'Creating account…' : 'Create Account →'}
          </button>
        </form>

        {/* Footer links */}
        <div className="auth-footer">
          <span>Already have an account?</span>
          <button type="button" className="auth-link" onClick={onGoLogin}>
            Sign In
          </button>
        </div>

      </div>
    </div>
  );
}
