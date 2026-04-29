import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from './context/useApp';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import SendMoney from './pages/SendMoney/SendMoney';
import BillPayments from './pages/BillPayments/BillPayments';
import MobileTopup from './pages/MobileTopup/MobileTopup';
import TransactionHistory from './pages/TransactionHistory/TransactionHistory';
import QRPay from './pages/QRPay/QRPay';
import Profile from './pages/Profile/Profile';

function ProtectedRoute({ children }) {
  const { state } = useApp();
  return state.isAuthenticated ? children : <Navigate to="/" />;
}

function AppRoutes() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/send-money" element={<ProtectedRoute><SendMoney /></ProtectedRoute>} />
        <Route path="/bill-payments" element={<ProtectedRoute><BillPayments /></ProtectedRoute>} />
        <Route path="/mobile-topup" element={<ProtectedRoute><MobileTopup /></ProtectedRoute>} />
        <Route path="/transactions" element={<ProtectedRoute><TransactionHistory /></ProtectedRoute>} />
        <Route path="/qr-pay" element={<ProtectedRoute><QRPay /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
