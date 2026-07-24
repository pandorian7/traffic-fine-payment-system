import { useState, useEffect } from 'react';
import './index.css';
import './App.css';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Header from './components/layout/Header';
import StepIndicator from './components/ui/StepIndicator';
import LookupForm from './features/lookup/LookupForm';
import PaymentForm from './features/payment/PaymentForm';
import PaymentSuccess from './features/payment/PaymentSuccess';
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';
import type { Page, Step, FineResponse, PaymentResponse } from './types/fine.types';

function AppContent() {
  const { isLoggedIn } = useAuth();
  
  // ── Page navigation ────────────────────────────────────────
  // Default to login if not authenticated
  const [page, setPage] = useState<Page>(isLoggedIn ? 'home' : 'login');
  const [registerSuccess, setRegisterSuccess] = useState(false);

  // ── Payment flow state ─────────────────────────────────────
  const [step, setStep]           = useState<Step>('lookup');
  const [fine, setFine]           = useState<FineResponse | null>(null);
  const [categoryId, setCategoryId] = useState<number>(0);
  const [payment, setPayment]     = useState<PaymentResponse | null>(null);

  // ── Auth enforcement ───────────────────────────────────────
  // If the user logs out while on the 'home' page, kick them back to login.
  // If they log in, send them to 'home'.
  useEffect(() => {
    if (!isLoggedIn && page === 'home') {
      setPage('login');
    } else if (isLoggedIn && (page === 'login' || page === 'register')) {
      setPage('home');
    }
  }, [isLoggedIn, page]);

  // ── Payment handlers ───────────────────────────────────────
  const handleFound   = (f: FineResponse, catId: number) => { setFine(f); setCategoryId(catId); setStep('payment'); };
  const handleSuccess = (p: PaymentResponse)             => { setPayment(p); setStep('success'); };
  const handleReset   = ()                               => { setFine(null); setPayment(null); setCategoryId(0); setStep('lookup'); };

  // ── Auth navigation handlers ───────────────────────────────
  const goHome     = () => { setPage('home'); setRegisterSuccess(false); };
  const goLogin    = () => { setPage('login'); setRegisterSuccess(false); };
  const goRegister = () => { setPage('register'); setRegisterSuccess(false); };

  return (
    <>
      {/* Login page — full screen, no Header/Footer */}
      {page === 'login' && !isLoggedIn && (
        <LoginPage
          onSuccess={() => { goHome(); }}
          onGoRegister={goRegister}
          successMessage={registerSuccess ? 'Account created successfully! Please sign in.' : undefined}
        />
      )}

      {/* Register page — full screen, no Header/Footer */}
      {page === 'register' && !isLoggedIn && (
        <RegisterPage
          onSuccess={() => { setRegisterSuccess(true); goLogin(); }}
          onGoLogin={goLogin}
        />
      )}

      {/* Home / Payment flow */}
      {page === 'home' && isLoggedIn && (
        <div className="container">
          <Header
            onGoLogin={goLogin}
            onGoRegister={goRegister}
            onGoHome={goHome}
          />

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
      )}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
