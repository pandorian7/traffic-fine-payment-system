import { useState } from 'react';
import './index.css';
import './App.css';
import Header from './components/layout/Header';
import type { Step, FineResponse, PaymentResponse } from './types/fine.types';
import LookupForm from './features/lookup/LookupForm';
import PaymentForm from './features/payment/PaymentForm';
import PaymentSuccess from './features/payment/PaymentSuccess';
import StepIndicator from './components/ui/StepIndicator';

export default function App() {
  const [step, setStep]           = useState<Step>('lookup');
  const [fine, setFine]           = useState<FineResponse | null>(null);
  const [categoryId, setCategoryId] = useState<number>(0);
  const [payment, setPayment]     = useState<PaymentResponse | null>(null);

  const handleFound   = (f: FineResponse, catId: number) => { setFine(f); setCategoryId(catId); setStep('payment'); };
  const handleSuccess = (p: PaymentResponse)             => { setPayment(p); setStep('success'); };
  const handleReset   = ()                               => { setFine(null); setPayment(null); setCategoryId(0); setStep('lookup'); };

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
            categoryId={categoryId}
            onSuccess={handleSuccess}
            onBack={() => setStep('lookup')}
          />
        )}

        {step === 'success' && payment && (
          <PaymentSuccess payment={payment} onReset={handleReset} />
        )}
      </main>

      <footer className="consumer-footer">
        © {new Date().getFullYear()} Sri Lanka Police — Traffic Fine Payment Portal &nbsp;·&nbsp;
        Secure &amp; Encrypted
      </footer>
    </div>
  );
}
