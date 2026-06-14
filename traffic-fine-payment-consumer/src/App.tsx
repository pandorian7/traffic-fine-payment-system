import { useState } from 'react';
import './index.css';
import './App.css';
import Header from './components/layout/Header';
import type { Step, FineInfo } from './types/fine.types';
import LookupForm from './features/lookup/LookupForm';
import PaymentForm from './features/payment/PaymentForm';
import PaymentSuccess from './features/payment/PaymentSuccess';
import StepIndicator from './components/ui/StepIndicator';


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
