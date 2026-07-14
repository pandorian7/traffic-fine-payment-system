import React, { useState, useEffect } from 'react';
import type { FineResponse, FineCategory, LookupFormState, FormErrors } from '../../types/fine.types';
import { getCategories, lookupFine } from '../../api/fineApi';

interface Props {
  onFound: (fine: FineResponse, categoryId: number) => void;
}

export default function LookupForm({ onFound }: Props) {
  // ── Category dropdown state ──────────────────────────────────
  const [categories, setCategories]         = useState<FineCategory[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError]     = useState('');

  // ── Lookup form state ────────────────────────────────────────
  const [form, setForm]         = useState<LookupFormState>({ referenceNumber: '', categoryId: '' });
  const [errors, setErrors]     = useState<FormErrors>({});
  const [loading, setLoading]   = useState(false);
  const [apiError, setApiError] = useState('');

  // ── Load categories on mount ─────────────────────────────────
  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategoriesError('Failed to load fine categories. Please refresh.'))
      .finally(() => setCategoriesLoading(false));
  }, []);

  // ── Validation ───────────────────────────────────────────────
  const validate = (): boolean => {
    const e: FormErrors = {};

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!form.referenceNumber.trim()) {
      e.referenceNumber = 'Fine reference number is required.';
    } else if (!uuidRegex.test(form.referenceNumber.trim())) {
      e.referenceNumber = 'Enter a valid UUID (e.g. xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx).';
    }

    if (form.categoryId === '') {
      e.categoryId = 'Please select a fine category.';
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ── Submit ───────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setApiError('');
    setLoading(true);

    try {
      const data = await lookupFine(
        form.referenceNumber.trim(),
        form.categoryId as number,
      );
      onFound(data, form.categoryId as number);
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ── Derived helpers ──────────────────────────────────────────
  const selectedCategory = categories.find(c => c.id === form.categoryId);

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

      {categoriesError && (
        <div className="pay-alert pay-alert--error" role="alert" style={{ marginBottom: 'var(--space-5)' }}>
          {categoriesError}
        </div>
      )}

      <form className="pay-form" onSubmit={handleSubmit} noValidate>

        {/* Reference Number — accepts UUID */}
        <div className="pay-field">
          <label className="pay-label" htmlFor="refNum">
            Fine Reference Number <span>*</span>
          </label>
          <input
            id="refNum"
            type="text"
            className={`pay-input ${errors.referenceNumber ? 'pay-input--error' : ''}`}
            placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
            value={form.referenceNumber}
            onChange={e => setForm(f => ({ ...f, referenceNumber: e.target.value }))}
            disabled={loading}
            autoComplete="off"
            spellCheck={false}
          />
          {errors.referenceNumber ? (
            <span className="pay-error-text">{errors.referenceNumber}</span>
          ) : (
            <span className="pay-hint-text">Found on the top of your fine sheet (UUID format).</span>
          )}
        </div>

        {/* Category — dropdown from GET /api/categories */}
        <div className="pay-field">
          <label className="pay-label" htmlFor="catId">
            Fine Category <span>*</span>
          </label>

          {categoriesLoading ? (
            <div className="pay-input pay-input--loading" aria-busy="true">
              <span className="pay-btn__spinner" style={{ borderTopColor: 'var(--accent-primary)' }} />
              <span style={{ marginLeft: 'var(--space-2)', color: 'var(--text-muted)' }}>
                Loading categories…
              </span>
            </div>
          ) : (
            <select
              id="catId"
              className={`pay-input pay-select ${errors.categoryId ? 'pay-input--error' : ''}`}
              value={form.categoryId}
              onChange={e => setForm(f => ({
                ...f,
                categoryId: e.target.value === '' ? '' : Number(e.target.value),
              }))}
              disabled={loading || categoriesLoading}
            >
              <option value="">— Select a category —</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.category} — {cat.description}
                </option>
              ))}
            </select>
          )}

          {errors.categoryId && (
            <span className="pay-error-text">{errors.categoryId}</span>
          )}

          {/* Show standard amount as hint when a category is selected */}
          {selectedCategory && !errors.categoryId && (
            <span className="pay-hint-text">
              Standard fine amount: <strong style={{ color: 'var(--status-warning)' }}>
                LKR {selectedCategory.standard_amount.toLocaleString()}
              </strong>
            </span>
          )}
        </div>

        <button id="lookup-submit" type="submit" className="pay-btn" disabled={loading || categoriesLoading}>
          {loading && <span className="pay-btn__spinner" />}
          {loading ? 'Searching…' : 'Look Up Fine →'}
        </button>
      </form>
    </div>
  );
}
