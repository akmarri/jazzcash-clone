import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import './Register.css';

export default function Register() {
  const [form, setForm] = useState({ name: '', cnic: '', phone: '', pin: '', confirmPin: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { dispatch } = useApp();

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) { setError('Please enter your name'); return; }
    if (!form.cnic || form.cnic.length < 13) { setError('Please enter a valid 13-digit CNIC'); return; }
    if (!form.phone || form.phone.length < 11) { setError('Please enter a valid phone number'); return; }
    if (!form.pin || form.pin.length < 4) { setError('Please enter a 4-digit PIN'); return; }
    if (form.pin !== form.confirmPin) { setError('PINs do not match'); return; }

    dispatch({
      type: 'LOGIN',
      payload: { phone: form.phone, name: form.name },
    });
    navigate('/dashboard');
  };

  return (
    <div className="register-page">
      <div className="register-header">
        <div className="register-logo">
          <div className="logo-icon">JC</div>
          <h1 className="logo-text">JazzCash</h1>
        </div>
      </div>

      <div className="register-form-container">
        <h2 className="register-title">Create Account</h2>
        <p className="register-desc">Open your JazzCash mobile account</p>

        <form onSubmit={handleRegister} className="register-form">
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <div className="input-wrapper">
              <input
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="input-field"
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">CNIC Number</label>
            <div className="input-wrapper">
              <input
                type="tel"
                placeholder="XXXXX-XXXXXXX-X"
                value={form.cnic}
                onChange={(e) => handleChange('cnic', e.target.value.replace(/\D/g, '').slice(0, 13))}
                className="input-field"
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Mobile Number</label>
            <div className="input-wrapper">
              <span className="input-prefix">🇵🇰 +92</span>
              <input
                type="tel"
                placeholder="3XX XXXXXXX"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value.replace(/\D/g, '').slice(0, 11))}
                className="input-field"
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Set MPIN</label>
            <div className="input-wrapper">
              <input
                type="password"
                placeholder="4-digit PIN"
                value={form.pin}
                onChange={(e) => handleChange('pin', e.target.value.replace(/\D/g, '').slice(0, 4))}
                className="input-field"
                maxLength={4}
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Confirm MPIN</label>
            <div className="input-wrapper">
              <input
                type="password"
                placeholder="Re-enter PIN"
                value={form.confirmPin}
                onChange={(e) => handleChange('confirmPin', e.target.value.replace(/\D/g, '').slice(0, 4))}
                className="input-field"
                maxLength={4}
              />
            </div>
          </div>

          {error && <p className="register-error">{error}</p>}

          <button type="submit" className="register-btn">
            Create Account
          </button>
        </form>

        <div className="register-footer">
          <p>Already have an account?</p>
          <Link to="/" className="login-link">Sign In</Link>
        </div>
      </div>
    </div>
  );
}
