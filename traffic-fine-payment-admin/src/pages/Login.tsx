import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch {
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login">
      <div className="login__card">
        {/* Logo */}
        <div className="login__logo">
          <div className="login__logo-icon">
            <Shield size={24} />
          </div>
          <div className="login__logo-text">
            <span className="login__logo-title">TrafficSL</span>
            <span className="login__logo-subtitle">Admin Portal</span>
          </div>
        </div>

        {/* Heading */}
        <div className="login__heading">
          <h2>Welcome back</h2>
          <p>Sign in to your admin account</p>
        </div>

        {/* Error */}
        {error && <div className="login__error" role="alert">{error}</div>}

        {/* Form */}
        <form className="login__form" onSubmit={handleSubmit}>
          <div className="login__field">
            <label className="login__label" htmlFor="login-email">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              className="login__input"
              placeholder="admin@trafficsl.lk"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="login__field">
            <label className="login__label" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              className="login__input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="login__submit"
            id="login-submit"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        {/* Demo credentials */}
        <div className="login__demo">
          <p>Demo credentials</p>
          <code>admin@trafficsl.lk / admin123</code>
        </div>
      </div>
    </div>
  );
}
