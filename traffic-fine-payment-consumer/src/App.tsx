import { useState } from 'react';
import './index.css';
import './App.css';
import Header from './components/layout/Header';
import type { Step, FineInfo } from './types/fine.types';
import LookupForm from './features/lookup/LookupForm';
import PaymentForm from './features/payment/PaymentForm';
import PaymentSuccess from './features/payment/PaymentSuccess';

/* ────────────────────────────────────────────
   STEP INDICATOR
──────────────────────────────────────────── */
function StepIndicator({ step }: { step: Step }) {
  const steps: { key: Step; label: string }[] = [
    { key: 'lookup',  label: 'Find Fine'     },
    { key: 'payment', label: 'Pay'           },
    { key: 'success', label: 'Confirmation'  },
  ];

  const order: Record<Step, number> = { lookup: 0, payment: 1, success: 2 };
  const current = order[step];

  return (
    <div className="step-indicator">
      {steps.map((s, i) => (
        <div key={s.key} className="step-indicator__item" style={{ flex: 'unset' }}>
          {i > 0 && (
            <div
              className={`step-indicator__line ${current > i - 1 ? 'step-indicator__line--done' : ''}`}
              style={{ flex: 1, minWidth: 32 }}
            />
          )}
          <div
            className={[
              'step-indicator__dot',
              current === i ? 'step-indicator__dot--active' : '',
              current > i   ? 'step-indicator__dot--done'   : '',
            ].filter(Boolean).join(' ')}
          >
            {current > i ? '✓' : i + 1}
          </div>
          <span
            className={`step-indicator__label ${current === i ? 'step-indicator__label--active' : ''}`}
          >
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────
   ROOT APP
──────────────────────────────────────────── */
export default function App() {
  const [step, setStep]     = useState<Step>('lookup');
  const [fine, setFine]     = useState<FineInfo | null>(null);
  const [txnId, setTxnId]   = useState('');

  const handleFound   = (f: FineInfo) => { setFine(f); setStep('payment'); };
  const handleSuccess = (id: string)  => { setTxnId(id); setStep('success'); };
  const handleReset   = ()            => { setFine(null); setTxnId(''); setStep('lookup'); };

  return (
    <div className="container">
      <Header />
      <main className="main-content">
        <StepIndicator step={step} />

        {step === 'lookup' && (
          <LookupForm onFound={handleFound} />
        )}

        {step === 'payment' && fine && (
          <PaymentForm
            fine={fine}
            onSuccess={handleSuccess}
            onBack={() => setStep('lookup')}
          />
        )}

        {step === 'success' && (
          <PaymentSuccess txnId={txnId} onReset={handleReset} />
        )}
      </main>

      {/* Footer */}
      <footer className="consumer-footer">
        © {new Date().getFullYear()} Sri Lanka Police — Traffic Fine Payment Portal &nbsp;·&nbsp;
        Secure &amp; Encrypted
      </footer>
    </div>
  );
}
