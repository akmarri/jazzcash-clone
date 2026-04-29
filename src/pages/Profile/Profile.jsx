import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import Header from '../../components/Header';
import BottomNav from '../../components/BottomNav';
import './Profile.css';

const menuItems = [
  { icon: '👤', label: 'Personal Info', desc: 'Name, CNIC, email' },
  { icon: '🔒', label: 'Security', desc: 'Change MPIN, biometrics' },
  { icon: '🏦', label: 'Bank Accounts', desc: 'Linked bank accounts' },
  { icon: '💳', label: 'Cards', desc: 'Debit & credit cards' },
  { icon: '📊', label: 'Account Limits', desc: 'Transaction limits' },
  { icon: '🔔', label: 'Notifications', desc: 'Push & SMS alerts' },
  { icon: '🌐', label: 'Language', desc: 'English, اردو' },
  { icon: '❓', label: 'Help & Support', desc: 'FAQs, contact us' },
  { icon: '📄', label: 'Terms & Conditions', desc: 'Legal information' },
];

export default function Profile() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    navigate('/');
  };

  return (
    <div className="profile-page">
      <Header title="My Account" showBack />

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-avatar">
            {state.user?.name?.charAt(0) || 'A'}
          </div>
          <div className="profile-info">
            <h2 className="profile-name">{state.user?.name || 'Abdullah'}</h2>
            <p className="profile-phone">{state.user?.phone || '03XX-XXXXXXX'}</p>
          </div>
          <div className="profile-level">
            <span className="level-badge">Level 1</span>
            <span className="level-text">Basic Account</span>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-item">
            <span className="stat-value">Rs. {state.balance.toLocaleString()}</span>
            <span className="stat-label">Balance</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value">{state.transactions.length}</span>
            <span className="stat-label">Transactions</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value">Rs. 50,000</span>
            <span className="stat-label">Daily Limit</span>
          </div>
        </div>

        <div className="profile-menu">
          {menuItems.map((item) => (
            <button key={item.label} className="menu-item">
              <span className="menu-icon">{item.icon}</span>
              <div className="menu-text">
                <span className="menu-label">{item.label}</span>
                <span className="menu-desc">{item.desc}</span>
              </div>
              <span className="menu-arrow">›</span>
            </button>
          ))}
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <span>🚪</span> Sign Out
        </button>
      </div>

      <div className="bottom-spacer" />
      <BottomNav />
    </div>
  );
}
