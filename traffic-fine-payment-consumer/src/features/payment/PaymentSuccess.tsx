import type { PaymentResponse } from '../../types/fine.types';

interface Props {
  payment: PaymentResponse;
  onReset: () => void;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('en-LK', {
    year: 'numeric', month: 'long', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export default function PaymentSuccess({ payment, onReset }: Props) {
  return (
    <div className="pay-card">
      <div className="pay-success">
        {/* Icon */}
        <div className="pay-success__icon">✓</div>

        <h2>Payment Successful!</h2>
        <p>
          Your traffic fine has been settled. The issuing officer has been
          notified and you may now retrieve your license.
        </p>

        {/* Receipt block */}
        <div className="pay-success__ref">
          <div className="pay-success__ref-label">Transaction Reference</div>
          <div className="pay-success__ref-number">{payment.transaction_reference}</div>
        </div>

        {/* Payment details */}
        <div className="fine-detail" style={{ textAlign: 'left', marginBottom: 'var(--space-6)' }}>
          <div className="fine-detail__rows">
            <div className="fine-detail__row">
              <span className="fine-detail__key">Driver</span>
              <span className="fine-detail__val">{payment.driver_name}</span>
            </div>
            <div className="fine-detail__row">
              <span className="fine-detail__key">Violation</span>
              <span className="fine-detail__val">{payment.category_description}</span>
            </div>
            <div className="fine-detail__row">
              <span className="fine-detail__key">Amount Paid</span>
              <span className="fine-detail__val" style={{ color: 'var(--status-success)', fontWeight: 700 }}>
                LKR {payment.amount_paid.toLocaleString()}
              </span>
            </div>
            <div className="fine-detail__row">
              <span className="fine-detail__key">Method</span>
              <span className="fine-detail__val">{payment.payment_method}</span>
            </div>
            <div className="fine-detail__row">
              <span className="fine-detail__key">Paid At</span>
              <span className="fine-detail__val">{formatDate(payment.paid_at)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          <button
            id="pay-again-btn"
            type="button"
            className="pay-btn pay-btn--ghost"
            onClick={onReset}
            style={{ flex: 1 }}
          >
            Pay Another Fine
          </button>
          <button
            type="button"
            className="pay-btn"
            onClick={() => window.print()}
            style={{ flex: 1 }}
          >
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
}
