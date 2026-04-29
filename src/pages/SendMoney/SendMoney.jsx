import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import Header from '../../components/Header';
import BottomNav from '../../components/BottomNav';
import SuccessModal from '../../components/SuccessModal';
import './SendMoney.css';

export default function SendMoney() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ phone: '', amount: '', purpose: 'Personal' });
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const purposes = ['Personal', 'Business', 'Family', 'Rent', 'Shopping', 'Other'];

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const selectContact = (contact) => {
    setForm((prev) => ({ ...prev, phone: contact.phone.replace(/-/g, '') }));
  };

  const handleNext = () => {
    if (!form.phone || form.phone.length < 11) {
      setError('Please enter a valid phone number');
      return;
    }
    if (!form.amount || Number(form.amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    if (Number(form.amount) > state.balance) {
      setError('Insufficient balance');
      return;
    }
    setStep(2);
  };

  const handleSend = () => {
    const contact = state.contacts.find((c) => c.phone.replace(/-/g, '') === form.phone);
    dispatch({
      type: 'SEND_MONEY',
      payload: {
        name: contact?.name || form.phone,
        phone: form.phone,
        amount: form.amount,
      },
    });
    setShowSuccess(true);
  };

  return (
    <div className="send-money-page">
      <Header title="Send Money" showBack />

      <div className="send-content">
        {step === 1 ? (
          <>
            <div className="send-section">
              <h3 className="send-section-title">Recent Contacts</h3>
              <div className="contacts-scroll">
                {state.contacts.map((contact) => (
                  <button
                    key={contact.id}
                    className={`contact-chip ${form.phone === contact.phone.replace(/-/g, '') ? 'selected' : ''}`}
                    onClick={() => selectContact(contact)}
                  >
                    <div className="contact-avatar">{contact.avatar}</div>
                    <span className="contact-name">{contact.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="send-form">
              <div className="input-group">
                <label className="input-label">Mobile Number</label>
                <div className="input-wrapper">
                  <span className="input-prefix">+92</span>
                  <input
                    type="tel"
                    placeholder="Enter mobile number"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value.replace(/\D/g, '').slice(0, 11))}
                    className="input-field"
                  />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Amount (PKR)</label>
                <div className="input-wrapper amount-input">
                  <span className="input-prefix">Rs.</span>
                  <input
                    type="tel"
                    placeholder="0"
                    value={form.amount}
                    onChange={(e) => handleChange('amount', e.target.value.replace(/\D/g, ''))}
                    className="input-field amount-field"
                  />
                </div>
                <div className="quick-amounts">
                  {[500, 1000, 2000, 5000].map((amt) => (
                    <button
                      key={amt}
                      className="quick-amount-btn"
                      onClick={() => handleChange('amount', String(amt))}
                    >
                      Rs. {amt.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Purpose</label>
                <div className="purpose-tags">
                  {purposes.map((p) => (
                    <button
                      key={p}
                      className={`purpose-tag ${form.purpose === p ? 'active' : ''}`}
                      onClick={() => handleChange('purpose', p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {error && <p className="send-error">{error}</p>}

              <button className="send-btn" onClick={handleNext}>
                Continue
              </button>
            </div>
          </>
        ) : (
          <div className="confirm-section">
            <div className="confirm-card">
              <h3 className="confirm-title">Confirm Transfer</h3>
              <div className="confirm-details">
                <div className="confirm-row">
                  <span>To</span>
                  <span className="confirm-value">{form.phone}</span>
                </div>
                <div className="confirm-row">
                  <span>Amount</span>
                  <span className="confirm-value highlight">Rs. {Number(form.amount).toLocaleString()}</span>
                </div>
                <div className="confirm-row">
                  <span>Fee</span>
                  <span className="confirm-value">Rs. 0</span>
                </div>
                <div className="confirm-row">
                  <span>Purpose</span>
                  <span className="confirm-value">{form.purpose}</span>
                </div>
                <div className="confirm-divider" />
                <div className="confirm-row total">
                  <span>Total</span>
                  <span className="confirm-value">Rs. {Number(form.amount).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="confirm-actions">
              <button className="send-btn secondary" onClick={() => setStep(1)}>
                Edit
              </button>
              <button className="send-btn" onClick={handleSend}>
                Send Now
              </button>
            </div>
          </div>
        )}
      </div>

      <SuccessModal
        show={showSuccess}
        title="Money Sent!"
        amount={form.amount}
        message={`Successfully sent to ${form.phone}`}
        onClose={() => { setShowSuccess(false); navigate('/dashboard'); }}
      />

      <div className="bottom-spacer" />
      <BottomNav />
    </div>
  );
}
