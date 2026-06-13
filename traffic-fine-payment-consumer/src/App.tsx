import { useState } from 'react';
import './index.css';
import './App.css';

/* ────────────────────────────────────────────
   TYPES
──────────────────────────────────────────── */
type Step = 'lookup' | 'payment' | 'success';

interface FineInfo {
  referenceNumber: string;
  categoryId: string;
  categoryName: string;
  officerName: string;
  location: string;
  issuedAt: string;
  amount: number;
  status: 'PENDING' | 'PAID';
}

interface LookupForm {
  referenceNumber: string;
  categoryId: string;
}

interface PaymentForm {
  cardHolder: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

interface FormErrors {
  [key: string]: string;
}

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
   STEP 1 — LOOKUP FORM
──────────────────────────────────────────── */
function LookupStep({
  onFound,
}: {
  onFound: (fine: FineInfo) => void;
}) {
  const [form, setForm]     = useState<LookupForm>({ referenceNumber: '', categoryId: '' });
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
      // TODO (teammate): replace with real API call
      // const res = await fetch(`/api/fines/lookup?ref=${form.referenceNumber}&category=${form.categoryId}`);
      // if (!res.ok) throw new Error('Fine not found');
      // const data = await res.json();
      // onFound(data);

      // ── MOCK response for now ──
      await new Promise(r => setTimeout(r, 1200));

      if (form.referenceNumber.toLowerCase() === 'notfound') {
        throw new Error('No fine found with the provided reference number and category.');
      }

      onFound({
        referenceNumber: form.referenceNumber.toUpperCase(),
        categoryId:      form.categoryId.toUpperCase(),
        categoryName:    'Speeding (>25km/h over limit)',
        officerName:     'PC. Rajapaksa K.B.',
        location:        'Colombo - Kandy Highway, KM 42',
        issuedAt:        '2026-06-13  09:35 AM',
        amount:          2500,
        status:          'PENDING',
      });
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

/* ────────────────────────────────────────────
   STEP 2 — PAYMENT FORM
──────────────────────────────────────────── */
function PaymentStep({
  fine,
  onSuccess,
  onBack,
}: {
  fine: FineInfo;
  onSuccess: (txnId: string) => void;
  onBack: () => void;
}) {
  const [form, setForm]       = useState<PaymentForm>({ cardHolder: '', cardNumber: '', expiry: '', cvv: '' });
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
      // TODO (teammate): replace with real API call
      // const res = await fetch('/api/payments', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     referenceNumber: fine.referenceNumber,
      //     categoryId: fine.categoryId,
      //     cardHolder: form.cardHolder,
      //     cardNumber: form.cardNumber.replace(/\s/g, ''),
      //     expiry: form.expiry,
      //     cvv: form.cvv,
      //   }),
      // });
      // if (!res.ok) throw new Error('Payment failed. Please check your card details.');
      // const data = await res.json();
      // onSuccess(data.transactionId);

      // ── MOCK response for now ──
      await new Promise(r => setTimeout(r, 1800));
      onSuccess(`TXN-${Date.now()}`);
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
            <span className="fine-detail__val fine-detail__amount">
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

/* ────────────────────────────────────────────
   STEP 3 — SUCCESS
──────────────────────────────────────────── */
function SuccessStep({ txnId, onReset }: { txnId: string; onReset: () => void }) {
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
        <button id="pay-again-btn" type="button" className="pay-btn" onClick={onReset}>
          Pay Another Fine
        </button>
      </div>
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
    <div className="app">
      {/* Header */}
      <header className="consumer-header">
        <div className="consumer-header__brand">
          <div className="consumer-header__icon">🚔</div>
          <div>
            <div className="consumer-header__name">TrafficSL</div>
            <div className="consumer-header__sub">Fine Payment Portal</div>
          </div>
        </div>
        <div className="consumer-header__spacer" />
        <span className="consumer-header__gov-badge">🇱🇰 Sri Lanka Police</span>
      </header>

      {/* Main */}
      <main className="consumer-main">
        <div className="consumer-main__inner">
          {/* Hero */}
          {step === 'lookup' && (
            <div className="pay-hero">
              <div className="pay-hero__badge">
                <span className="pay-hero__badge-dot" />
                Secure Online Payment
              </div>
              <h1>Pay Your Traffic Fine</h1>
              <p>Enter your fine details to find and settle your outstanding penalty.</p>
            </div>
          )}

          {/* Step Indicator */}
          <StepIndicator step={step} />

          {/* Steps */}
          {step === 'lookup' && (
            <LookupStep onFound={handleFound} />
          )}

          {step === 'payment' && fine && (
            <PaymentStep
              fine={fine}
              onSuccess={handleSuccess}
              onBack={() => setStep('lookup')}
            />
          )}

          {step === 'success' && (
            <SuccessStep txnId={txnId} onReset={handleReset} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="consumer-footer">
        © {new Date().getFullYear()} Sri Lanka Police — Traffic Fine Payment Portal &nbsp;·&nbsp;
        Secure &amp; Encrypted
      </footer>
    </div>
  );
}
