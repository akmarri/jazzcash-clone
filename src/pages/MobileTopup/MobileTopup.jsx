import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import Header from '../../components/Header';
import BottomNav from '../../components/BottomNav';
import SuccessModal from '../../components/SuccessModal';
import './MobileTopup.css';

const operators = [
  { id: 'jazz', name: 'Jazz', color: '#DC1F28', prefixes: ['030', '031'] },
  { id: 'telenor', name: 'Telenor', color: '#0072C6', prefixes: ['034'] },
  { id: 'zong', name: 'Zong', color: '#68A534', prefixes: ['031'] },
  { id: 'ufone', name: 'Ufone', color: '#F58220', prefixes: ['033'] },
];

const topupAmounts = [50, 100, 200, 300, 500, 1000, 1500, 2000];

export default function MobileTopup() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [selectedOperator, setSelectedOperator] = useState(operators[0]);
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleTopup = () => {
    if (!phone || phone.length < 11) { setError('Please enter a valid phone number'); return; }
    if (!amount || Number(amount) <= 0) { setError('Please select or enter an amount'); return; }
    if (Number(amount) > state.balance) { setError('Insufficient balance'); return; }

    dispatch({
      type: 'MOBILE_TOPUP',
      payload: {
        name: `${selectedOperator.name} Prepaid`,
        phone,
        amount,
      },
    });
    setShowSuccess(true);
  };

  return (
    <div className="topup-page">
      <Header title="Mobile Top-up" showBack />

      <div className="topup-content">
        <div className="topup-form">
          <div className="operator-section">
            <label className="input-label">Select Operator</label>
            <div className="operator-grid">
              {operators.map((op) => (
                <button
                  key={op.id}
                  className={`operator-card ${selectedOperator.id === op.id ? 'active' : ''}`}
                  onClick={() => setSelectedOperator(op)}
                  style={{ '--op-color': op.color }}
                >
                  <div className="operator-badge" style={{ background: op.color }}>
                    {op.name.charAt(0)}
                  </div>
                  <span className="operator-name">{op.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Mobile Number</label>
            <div className="input-wrapper">
              <span className="input-prefix">+92</span>
              <input
                type="tel"
                placeholder="3XX XXXXXXX"
                value={phone}
                onChange={(e) => { setPhone(e.target.value.replace(/\D/g, '').slice(0, 11)); setError(''); }}
                className="input-field"
              />
            </div>
          </div>

          <div className="amount-section">
            <label className="input-label">Select Amount</label>
            <div className="topup-amounts-grid">
              {topupAmounts.map((amt) => (
                <button
                  key={amt}
                  className={`topup-amount-btn ${amount === String(amt) ? 'active' : ''}`}
                  onClick={() => { setAmount(String(amt)); setError(''); }}
                >
                  Rs. {amt}
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Or Enter Custom Amount</label>
            <div className="input-wrapper">
              <span className="input-prefix">Rs.</span>
              <input
                type="tel"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => { setAmount(e.target.value.replace(/\D/g, '')); setError(''); }}
                className="input-field"
              />
            </div>
          </div>

          {error && <p className="topup-error">{error}</p>}

          <button className="topup-btn" onClick={handleTopup}>
            Recharge Now
          </button>
        </div>
      </div>

      <SuccessModal
        show={showSuccess}
        title="Top-up Successful!"
        amount={amount}
        message={`${selectedOperator.name} recharge of Rs. ${Number(amount).toLocaleString()} to ${phone}`}
        onClose={() => { setShowSuccess(false); navigate('/dashboard'); }}
      />

      <div className="bottom-spacer" />
      <BottomNav />
    </div>
  );
}
