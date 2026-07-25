import { useState } from 'react';
import { UserPlus, Shield, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../services/api';
import './RegisterOfficer.css';

export default function RegisterOfficer() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    badgeNumber: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const validateForm = () => {
    if (!formData.fullName.trim()) return 'Full name is required.';
    
    // Backend requires the word "police" in the email to grant OFFICER role
    if (!formData.email.toLowerCase().includes('police')) {
      return 'Officer emails must contain the word "police" (e.g., john.police@trafficsl.lk).';
    }

    // Sri Lankan mobile number regex (e.g., 0712345678 or +94712345678)
    const phoneRegex = /^(?:\+94|0)?7\d{8}$/;
    if (!phoneRegex.test(formData.phoneNumber)) {
      return 'Invalid Sri Lankan mobile number. Format: 07XXXXXXXX or +947XXXXXXXX';
    }

    if (!formData.badgeNumber.trim()) return 'Badge number is required for officers.';
    if (formData.password.length < 6) return 'Password must be at least 6 characters.';

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const payload = {
        email: formData.email,
        password: formData.password,
        full_name: formData.fullName,
        phone_number: formData.phoneNumber,
        badge_number: formData.badgeNumber
      };
      await api.post('/auth/register', payload);
      setSuccess(`Officer ${formData.fullName} successfully registered!`);
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phoneNumber: '',
        badgeNumber: '',
        password: '',
      });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="register-page">
      <div className="register-header">
        <div className="register-header__icon">
          <Shield size={24} />
        </div>
        <div>
          <h2 className="register-header__title">Register Traffic Officer</h2>
          <p className="register-header__subtitle">Create a new account for a police officer to use the mobile application.</p>
        </div>
      </div>

      <div className="register-card">
        {error && (
          <div className="alert alert--danger">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}
        
        {success && (
          <div className="alert alert--success">
            <CheckCircle size={18} />
            <span>{success}</span>
          </div>
        )}

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="e.g. Officer John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="badgeNumber">Badge Number</label>
              <input
                type="text"
                id="badgeNumber"
                name="badgeNumber"
                value={formData.badgeNumber}
                onChange={handleChange}
                placeholder="e.g. BDG-7842"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. john.police@trafficsl.lk"
                required
              />
              <span className="form-hint">Must contain the word "police"</span>
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="e.g. 0712345678"
                required
              />
              <span className="form-hint">Sri Lankan mobile number format</span>
            </div>

            <div className="form-group form-group--full">
              <label htmlFor="password">Temporary Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter at least 6 characters"
                required
                minLength={6}
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn--primary"
              disabled={loading}
            >
              {loading ? (
                'Registering...'
              ) : (
                <>
                  <UserPlus size={18} />
                  <span>Register Officer</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
