import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import './Login.css';

export default function Login() {
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { dispatch } = useApp();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!phone || phone.length < 11) {
      setError('Please enter a valid phone number');
      return;
    }
    if (!pin || pin.length < 4) {
      setError('Please enter a 4-digit PIN');
      return;
    }

    dispatch({
      type: 'LOGIN',
      payload: { phone, name: 'Abdullah' },
    });
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <div className="login-header">
        <div className="login-logo">
          <div className="logo-icon">JC</div>
          <h1 className="logo-text">JazzCash</h1>
          <p className="logo-subtitle">Your Mobile Account</p>
        </div>
      </div>

      <div className="login-form-container">
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-desc">Sign in to your JazzCash account</p>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <label className="input-label">Mobile Number</label>
            <div className="input-wrapper">
              <span className="input-prefix">🇵🇰 +92</span>
              <input
                type="tel"
                placeholder="3XX XXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))}
                className="input-field"
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">MPIN</label>
            <div className="input-wrapper">
              <input
                type={showPin ? 'text' : 'password'}
                placeholder="Enter 4-digit PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                className="input-field"
                maxLength={4}
              />
              <button
                type="button"
                className="pin-toggle"
                onClick={() => setShowPin(!showPin)}
              >
                {showPin ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-btn">
            Sign In
          </button>

          <button type="button" className="forgot-btn">
            Forgot MPIN?
          </button>
        </form>

        <div className="login-footer">
          <p>Don&apos;t have an account?</p>
          <Link to="/register" className="register-link">Create Account</Link>
        </div>
      </div>
    </div>
  );
}
