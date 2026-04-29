import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import BottomNav from '../../components/BottomNav';
import './Dashboard.css';

const quickActions = [
  { id: 'send', icon: '💸', label: 'Send Money', path: '/send-money', color: '#DC1F28' },
  { id: 'bill', icon: '🧾', label: 'Bill Payment', path: '/bill-payments', color: '#F5A623' },
  { id: 'topup', icon: '📱', label: 'Mobile Top-up', path: '/mobile-topup', color: '#10B981' },
  { id: 'qr', icon: '📷', label: 'QR Pay', path: '/qr-pay', color: '#3B82F6' },
];

const promos = [
  { id: 1, title: 'Send Money FREE!', desc: 'No charges on transfers up to Rs. 25,000', bg: 'linear-gradient(135deg, #DC1F28, #FF6B6B)' },
  { id: 2, title: 'Win Prizes!', desc: 'Pay bills & get a chance to win up to Rs. 1 Lac', bg: 'linear-gradient(135deg, #F5A623, #FFD07B)' },
  { id: 3, title: 'Cashback Offer', desc: 'Get 10% cashback on mobile top-ups', bg: 'linear-gradient(135deg, #10B981, #6EE7B7)' },
];

export default function Dashboard() {
  const { state } = useApp();
  const navigate = useNavigate();
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [activePromo, setActivePromo] = useState(0);

  const recentTransactions = state.transactions.slice(0, 4);

  const getTransactionIcon = (type) => {
    const icons = { sent: '↑', received: '↓', bill: '🧾', topup: '📱' };
    return icons[type] || '💰';
  };

  const getTransactionColor = (type) => {
    return type === 'received' ? 'var(--jc-green)' : 'var(--jc-red)';
  };

  return (
    <div className="dashboard-page">
      <div className="dash-header">
        <div className="dash-header-top">
          <div className="dash-user-info">
            <div className="dash-avatar">
              {state.user?.name?.charAt(0) || 'A'}
            </div>
            <div>
              <p className="dash-greeting">Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}</p>
              <h2 className="dash-name">{state.user?.name || 'Abdullah'}</h2>
            </div>
          </div>
          <div className="dash-header-actions">
            <button className="dash-icon-btn" title="Notifications">🔔</button>
            <button className="dash-icon-btn" title="Settings" onClick={() => navigate('/profile')}>⚙️</button>
          </div>
        </div>

        <div className="dash-balance-card">
          <div className="balance-header">
            <span className="balance-label">Available Balance</span>
            <button
              className="balance-toggle"
              onClick={() => setBalanceVisible(!balanceVisible)}
            >
              {balanceVisible ? '👁️' : '🙈'}
            </button>
          </div>
          <h1 className="balance-amount">
            {balanceVisible ? `Rs. ${state.balance.toLocaleString('en-PK', { minimumFractionDigits: 2 })}` : 'Rs. ****'}
          </h1>
          <p className="balance-account">Account: {state.user?.phone || '03XX-XXXXXXX'}</p>
        </div>
      </div>

      <div className="dash-content">
        <div className="quick-actions-section">
          <h3 className="section-title">Quick Actions</h3>
          <div className="quick-actions-grid">
            {quickActions.map((action) => (
              <button
                key={action.id}
                className="quick-action-item"
                onClick={() => navigate(action.path)}
              >
                <div className="quick-action-icon" style={{ background: `${action.color}15` }}>
                  <span>{action.icon}</span>
                </div>
                <span className="quick-action-label">{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="promo-section">
          <div className="promo-carousel">
            {promos.map((promo, idx) => (
              <div
                key={promo.id}
                className={`promo-card ${idx === activePromo ? 'active' : ''}`}
                style={{ background: promo.bg, display: idx === activePromo ? 'flex' : 'none' }}
              >
                <div className="promo-content">
                  <h3 className="promo-title">{promo.title}</h3>
                  <p className="promo-desc">{promo.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="promo-dots">
            {promos.map((_, idx) => (
              <button
                key={idx}
                className={`promo-dot ${idx === activePromo ? 'active' : ''}`}
                onClick={() => setActivePromo(idx)}
              />
            ))}
          </div>
        </div>

        <div className="recent-section">
          <div className="section-header">
            <h3 className="section-title">Recent Transactions</h3>
            <button className="see-all-btn" onClick={() => navigate('/transactions')}>See All</button>
          </div>
          <div className="transaction-list">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="transaction-item">
                <div className="tx-icon" style={{
                  background: `${getTransactionColor(tx.type)}15`,
                  color: getTransactionColor(tx.type)
                }}>
                  {getTransactionIcon(tx.type)}
                </div>
                <div className="tx-details">
                  <p className="tx-name">{tx.name}</p>
                  <p className="tx-date">{tx.date} • {tx.time}</p>
                </div>
                <div className="tx-amount" style={{ color: getTransactionColor(tx.type) }}>
                  {tx.type === 'received' ? '+' : '-'} Rs. {tx.amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="services-section">
          <h3 className="section-title">More Services</h3>
          <div className="services-grid">
            <button className="service-item" onClick={() => navigate('/bill-payments')}>
              <span className="service-icon">⚡</span>
              <span>Electricity</span>
            </button>
            <button className="service-item" onClick={() => navigate('/bill-payments')}>
              <span className="service-icon">🔥</span>
              <span>Gas</span>
            </button>
            <button className="service-item" onClick={() => navigate('/bill-payments')}>
              <span className="service-icon">🌐</span>
              <span>Internet</span>
            </button>
            <button className="service-item" onClick={() => navigate('/bill-payments')}>
              <span className="service-icon">📺</span>
              <span>Cable TV</span>
            </button>
            <button className="service-item" onClick={() => navigate('/mobile-topup')}>
              <span className="service-icon">🎮</span>
              <span>Gaming</span>
            </button>
            <button className="service-item" onClick={() => navigate('/bill-payments')}>
              <span className="service-icon">🎓</span>
              <span>Education</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bottom-spacer" />
      <BottomNav />
    </div>
  );
}
