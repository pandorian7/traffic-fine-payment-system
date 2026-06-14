import React from 'react';

export default function PaymentSuccess({ txnId, onReset }: { txnId: string; onReset: () => void }) {
  return (
    <div className="pay-card">
      <div className="pay-success">
        <div className="pay-success__icon">✓</div>
        <h2>Payment Successful!</h2>
        <p>
          Your traffic fine has been settled. The issuing officer has been notified
          and you may retrieve your license.
        </p>
        <div className="pay-success__ref">
          <div className="pay-success__ref-label">Transaction Reference</div>
          <div className="pay-success__ref-number">{txnId}</div>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-4)' }}>
          <button id="pay-again-btn" type="button" className="pay-btn pay-btn--ghost" onClick={onReset} style={{ flex: 1 }}>
            Pay Another Fine
          </button>
          <button type="button" className="pay-btn" onClick={() => window.print()} style={{ flex: 1 }}>
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
}
