import React, { useState } from 'react';
import type { FineResponse, PaymentResponse } from '../../types/fine.types';
import { processPayment } from '../../api/fineApi';

interface Props {
  fine: FineResponse;
  categoryId: number;
  onSuccess: (payment: PaymentResponse) => void;
  onBack: () => void;
}

/** Format an ISO datetime string to a human-readable local format */
function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('en-LK', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export default function PaymentForm({ fine, categoryId, onSuccess, onBack }: Props) {
  const [loading, setLoading]   = useState(false);
  const [apiError, setApiError] = useState('');

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError('');
    setLoading(true);

    try {
      const data = await processPayment(fine.reference_number, categoryId);
      onSuccess(data);
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : 'Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ── Fine Summary ─────────────────────────────────── */}
      <div className="fine-detail animate-slide-up">
        <div className="fine-detail__header">
          <h3>Fine Summary</h3>
          <span className="badge badge--warning">Unpaid</span>
        </div>
        <div className="fine-detail__rows">
          <div className="fine-detail__row">
            <span className="fine-detail__key">Reference No.</span>
            <span className="fine-detail__val" style={{ fontSize: 'var(--font-xs)', wordBreak: 'break-all' }}>
              {fine.reference_number}
            </span>
          </div>
          <div className="fine-detail__row">
            <span className="fine-detail__key">Vehicle</span>
            <span className="fine-detail__val">{fine.vehicle_number}</span>
          </div>
          {fine.driver_license_number && (
            <div className="fine-detail__row">
              <span className="fine-detail__key">License</span>
              <span className="fine-detail__val">{fine.driver_license_number}</span>
            </div>
          )}
          <div className="fine-detail__row">
            <span className="fine-detail__key">Violation</span>
            <span className="fine-detail__val">{fine.category_description}</span>
          </div>
          <div className="fine-detail__row">
            <span className="fine-detail__key">Category</span>
            <span className="fine-detail__val">{fine.category}</span>
          </div>
          {fine.district_name && (
            <div className="fine-detail__row">
              <span className="fine-detail__key">District</span>
              <span className="fine-detail__val" style={{ textTransform: 'capitalize' }}>
                {fine.district_name}, {fine.province_name}
              </span>
            </div>
          )}
          <div className="fine-detail__row">
            <span className="fine-detail__key">Officer</span>
            <span className="fine-detail__val">
              {fine.officer_name} ({fine.officer_badge_number})
            </span>
          </div>
          <div className="fine-detail__row">
            <span className="fine-detail__key">Issued</span>
            <span className="fine-detail__val">{formatDate(fine.issued_at)}</span>
          </div>
          <div className="fine-detail__row">
            <span className="fine-detail__key">Due By</span>
            <span className="fine-detail__val" style={{ color: 'var(--status-warning)' }}>
              {formatDate(fine.due_at)}
            </span>
          </div>
        </div>
      </div>

      {/* ── Payment Confirmation ─────────────────────────── */}
      <div className="pay-card animate-slide-up stagger-1">
        <div className="pay-card__header">
          <h2 className="pay-card__title">Confirm Payment</h2>
          <p className="pay-card__subtitle">
            Review your fine details above and confirm to complete the payment via the secure gateway.
          </p>
        </div>

        {apiError && (
          <div className="pay-alert pay-alert--error" role="alert" style={{ marginBottom: 'var(--space-5)' }}>
            ⚠ {apiError}
          </div>
        )}

        <form className="pay-form" onSubmit={handleConfirm} noValidate>
          {/* Amount summary row */}
          <div className="fine-detail" style={{ marginBottom: 0 }}>
            <div className="fine-detail__rows" style={{ gridTemplateColumns: '1fr' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0',
              }}>
                <div>
                  <div className="fine-detail__key">Total Amount Due</div>
                  <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: '2px' }}>
                    Paid via WEB · Sri Lanka Police Gateway
                  </div>
                </div>
                <span className="fine-detail__amount">
                  LKR {fine.amount.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="pay-alert pay-alert--info">
            🔒 Your payment is processed securely. No card details are stored by this portal.
          </div>

          <button id="pay-submit" type="submit" className="pay-btn" disabled={loading}>
            {loading && <span className="pay-btn__spinner" />}
            {loading ? 'Processing Payment…' : `Pay LKR ${fine.amount.toLocaleString()} →`}
          </button>

          <button
            type="button"
            className="pay-btn pay-btn--ghost"
            onClick={onBack}
            disabled={loading}
          >
            ← Back to Lookup
          </button>
        </form>
      </div>
    </>
  );
}
