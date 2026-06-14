import React, { useState } from 'react';
import type { FineInfo, LookupForm as LookupFormType, FormErrors } from '../../types/fine.types';
import { fineApi } from '../../api/fineApi';

export default function LookupForm({
  onFound,
}: {
  onFound: (fine: FineInfo) => void;
}) {
  const [form, setForm]     = useState<LookupFormType>({ referenceNumber: '', categoryId: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.referenceNumber.trim()) e.referenceNumber = 'Fine reference number is required.';
    if (!form.categoryId.trim())      e.categoryId      = 'Category ID is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setApiError('');
    setLoading(true);

    try {
      const data = await fineApi.lookupFine(form.referenceNumber, form.categoryId);
      onFound(data);
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pay-card animate-slide-up">
      <div className="pay-card__header">
        <h2 className="pay-card__title">Find Your Fine</h2>
        <p className="pay-card__subtitle">
          Enter the details from your traffic fine sheet issued by the officer.
        </p>
      </div>

      {apiError && (
        <div className="pay-alert pay-alert--error" role="alert" style={{ marginBottom: 'var(--space-5)' }}>
          ⚠ {apiError}
        </div>
      )}

      <form className="pay-form" onSubmit={handleSubmit} noValidate>
        <div className="pay-field">
          <label className="pay-label" htmlFor="refNum">
            Fine Reference Number <span>*</span>
          </label>
          <input
            id="refNum"
            type="text"
            className={`pay-input ${errors.referenceNumber ? 'pay-input--error' : ''}`}
            placeholder="e.g. TF-2026-001234"
            value={form.referenceNumber}
            onChange={e => setForm(f => ({ ...f, referenceNumber: e.target.value }))}
            disabled={loading}
            autoComplete="off"
          />
          {errors.referenceNumber && (
            <span className="pay-error-text">{errors.referenceNumber}</span>
          )}
        </div>

        <div className="pay-field">
          <label className="pay-label" htmlFor="catId">
            Fine Category ID <span>*</span>
          </label>
          <input
            id="catId"
            type="text"
            className={`pay-input ${errors.categoryId ? 'pay-input--error' : ''}`}
            placeholder="e.g. CAT-05"
            value={form.categoryId}
            onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))}
            disabled={loading}
            autoComplete="off"
          />
          {errors.categoryId && (
            <span className="pay-error-text">{errors.categoryId}</span>
          )}
          <span className="pay-hint-text">
            Found on the top-right of your fine sheet.
          </span>
        </div>

        <button id="lookup-submit" type="submit" className="pay-btn" disabled={loading}>
          {loading && <span className="pay-btn__spinner" />}
          {loading ? 'Searching…' : 'Look Up Fine →'}
        </button>
      </form>
    </div>
  );
}
