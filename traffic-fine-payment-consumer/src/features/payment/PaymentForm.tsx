import React, { useState } from 'react';
import type { FineInfo, PaymentForm as PaymentFormType, FormErrors } from '../../types/fine.types';
import { fineApi } from '../../api/fineApi';

export default function PaymentForm({
  fine,
  onSuccess,
  onBack,
}: {
  fine: FineInfo;
  onSuccess: (txnId: string) => void;
  onBack: () => void;
}) {
  const [form, setForm]       = useState<PaymentFormType>({ cardHolder: '', cardNumber: '', expiry: '', cvv: '' });
  const [errors, setErrors]   = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const formatCardNumber = (v: string) =>
    v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

  const formatExpiry = (v: string) => {
    const d = v.replace(/\D/g, '').slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.cardHolder.trim())                                     e.cardHolder  = 'Card holder name is required.';
    if (form.cardNumber.replace(/\s/g, '').length < 16)              e.cardNumber  = 'Enter a valid 16-digit card number.';
    if (!/^\d{2}\/\d{2}$/.test(form.expiry))                        e.expiry      = 'Enter expiry as MM/YY.';
    if (form.cvv.length < 3)                                         e.cvv         = 'Enter a valid CVV.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setApiError('');
    setLoading(true);

    try {
      const data = await fineApi.processPayment(fine.referenceNumber, fine.categoryId, form);
      onSuccess(data.transactionId);
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : 'Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Fine Summary */}
      <div className="fine-detail animate-slide-up">
        <div className="fine-detail__header">
          <h3>Fine Summary</h3>
          <span className="badge badge--warning">Unpaid</span>
        </div>
        <div className="fine-detail__rows">
          <div className="fine-detail__row">
            <span className="fine-detail__key">Reference</span>
            <span className="fine-detail__val">{fine.referenceNumber}</span>
          </div>
          <div className="fine-detail__row">
            <span className="fine-detail__key">Category</span>
            <span className="fine-detail__val">{fine.categoryId}</span>
          </div>
          <div className="fine-detail__row">
            <span className="fine-detail__key">Violation</span>
            <span className="fine-detail__val">{fine.categoryName}</span>
          </div>
          <div className="fine-detail__row">
            <span className="fine-detail__key">Location</span>
            <span className="fine-detail__val">{fine.location}</span>
          </div>
          <div className="fine-detail__row">
            <span className="fine-detail__key">Issued By</span>
            <span className="fine-detail__val">{fine.officerName}</span>
          </div>
          <div className="fine-detail__row">
            <span className="fine-detail__key">Amount Due</span>
            <span className="fine-detail__amount">
              LKR {fine.amount.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Payment Card */}
      <div className="pay-card animate-slide-up stagger-1">
        <div className="pay-card__header">
          <h2 className="pay-card__title">Card Payment</h2>
          <p className="pay-card__subtitle">Enter your card details to complete the payment.</p>
        </div>

        {apiError && (
          <div className="pay-alert pay-alert--error" role="alert" style={{ marginBottom: 'var(--space-5)' }}>
            ⚠ {apiError}
          </div>
        )}

        <form className="pay-form" onSubmit={handleSubmit} noValidate>
          <div className="pay-field">
            <label className="pay-label" htmlFor="cardHolder">
              Card Holder Name <span>*</span>
            </label>
            <input
              id="cardHolder"
              type="text"
              className={`pay-input ${errors.cardHolder ? 'pay-input--error' : ''}`}
              placeholder="As printed on card"
              value={form.cardHolder}
              onChange={e => setForm(f => ({ ...f, cardHolder: e.target.value }))}
              disabled={loading}
              autoComplete="cc-name"
            />
            {errors.cardHolder && <span className="pay-error-text">{errors.cardHolder}</span>}
          </div>

          <div className="pay-field">
            <label className="pay-label" htmlFor="cardNumber">
              Card Number <span>*</span>
            </label>
            <input
              id="cardNumber"
              type="text"
              inputMode="numeric"
              className={`pay-input ${errors.cardNumber ? 'pay-input--error' : ''}`}
              placeholder="1234 5678 9012 3456"
              value={form.cardNumber}
              onChange={e => setForm(f => ({ ...f, cardNumber: formatCardNumber(e.target.value) }))}
              disabled={loading}
              autoComplete="cc-number"
            />
            {errors.cardNumber && <span className="pay-error-text">{errors.cardNumber}</span>}
          </div>

          <div className="pay-field__row">
            <div className="pay-field">
              <label className="pay-label" htmlFor="expiry">
                Expiry Date <span>*</span>
              </label>
              <input
                id="expiry"
                type="text"
                inputMode="numeric"
                className={`pay-input ${errors.expiry ? 'pay-input--error' : ''}`}
                placeholder="MM/YY"
                value={form.expiry}
                onChange={e => setForm(f => ({ ...f, expiry: formatExpiry(e.target.value) }))}
                disabled={loading}
                autoComplete="cc-exp"
              />
              {errors.expiry && <span className="pay-error-text">{errors.expiry}</span>}
            </div>

            <div className="pay-field">
              <label className="pay-label" htmlFor="cvv">
                CVV <span>*</span>
              </label>
              <input
                id="cvv"
                type="password"
                inputMode="numeric"
                className={`pay-input ${errors.cvv ? 'pay-input--error' : ''}`}
                placeholder="• • •"
                value={form.cvv}
                maxLength={4}
                onChange={e => setForm(f => ({ ...f, cvv: e.target.value.replace(/\D/g, '') }))}
                disabled={loading}
                autoComplete="cc-csc"
              />
              {errors.cvv && <span className="pay-error-text">{errors.cvv}</span>}
            </div>
          </div>

          <hr className="pay-divider" />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>
            <span>Total Amount</span>
            <strong style={{ fontSize: 'var(--font-lg)', color: 'var(--status-warning)' }}>
              LKR {fine.amount.toLocaleString()}
            </strong>
          </div>

          <button id="pay-submit" type="submit" className="pay-btn" disabled={loading}>
            {loading && <span className="pay-btn__spinner" />}
            {loading ? 'Processing Payment…' : `Pay LKR ${fine.amount.toLocaleString()} →`}
          </button>

          <button type="button" className="pay-btn pay-btn--ghost" onClick={onBack} disabled={loading}>
            ← Back
          </button>
        </form>
      </div>
    </>
  );
}
