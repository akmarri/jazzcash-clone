import { useLocation, useNavigate } from 'react-router-dom';
import './BottomNav.css';

const navItems = [
  { path: '/dashboard', icon: '🏠', label: 'Home' },
  { path: '/send-money', icon: '💸', label: 'Send' },
  { path: '/qr-pay', icon: '📱', label: 'QR Pay' },
  { path: '/transactions', icon: '📋', label: 'History' },
  { path: '/profile', icon: '👤', label: 'Account' },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <button
          key={item.path}
          className={`bottom-nav-item ${location.pathname === item.path ? 'active' : ''}`}
          onClick={() => navigate(item.path)}
        >
          <span className="bottom-nav-icon">{item.icon}</span>
          <span className="bottom-nav-label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
