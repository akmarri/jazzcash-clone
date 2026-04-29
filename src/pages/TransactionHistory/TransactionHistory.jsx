import { useState } from 'react';
import { useApp } from '../../context/useApp';
import Header from '../../components/Header';
import BottomNav from '../../components/BottomNav';
import './TransactionHistory.css';

const filters = ['All', 'Sent', 'Received', 'Bills', 'Top-up'];

export default function TransactionHistory() {
  const { state } = useApp();
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredTransactions = state.transactions.filter((tx) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Sent') return tx.type === 'sent';
    if (activeFilter === 'Received') return tx.type === 'received';
    if (activeFilter === 'Bills') return tx.type === 'bill';
    if (activeFilter === 'Top-up') return tx.type === 'topup';
    return true;
  });

  const getTransactionIcon = (type) => {
    const icons = { sent: '↑', received: '↓', bill: '🧾', topup: '📱' };
    return icons[type] || '💰';
  };

  const getTransactionColor = (type) => {
    return type === 'received' ? 'var(--jc-green)' : 'var(--jc-red)';
  };

  const getTypeLabel = (type) => {
    const labels = { sent: 'Money Sent', received: 'Money Received', bill: 'Bill Payment', topup: 'Mobile Top-up' };
    return labels[type] || type;
  };

  return (
    <div className="history-page">
      <Header title="Transaction History" showBack />

      <div className="history-content">
        <div className="filter-tabs">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="history-summary">
          <div className="summary-item">
            <span className="summary-label">Total In</span>
            <span className="summary-value green">
              Rs. {state.transactions
                .filter((t) => t.type === 'received')
                .reduce((sum, t) => sum + t.amount, 0)
                .toLocaleString()}
            </span>
          </div>
          <div className="summary-divider" />
          <div className="summary-item">
            <span className="summary-label">Total Out</span>
            <span className="summary-value red">
              Rs. {state.transactions
                .filter((t) => t.type !== 'received')
                .reduce((sum, t) => sum + t.amount, 0)
                .toLocaleString()}
            </span>
          </div>
        </div>

        <div className="history-list">
          {filteredTransactions.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📭</span>
              <p>No transactions found</p>
            </div>
          ) : (
            filteredTransactions.map((tx) => (
              <div key={tx.id} className="history-item">
                <div className="history-tx-icon" style={{
                  background: `${getTransactionColor(tx.type)}15`,
                  color: getTransactionColor(tx.type)
                }}>
                  {getTransactionIcon(tx.type)}
                </div>
                <div className="history-tx-details">
                  <p className="history-tx-name">{tx.name}</p>
                  <p className="history-tx-type">{getTypeLabel(tx.type)}</p>
                  <p className="history-tx-date">{tx.date} • {tx.time}</p>
                </div>
                <div className="history-tx-amount" style={{ color: getTransactionColor(tx.type) }}>
                  {tx.type === 'received' ? '+' : '-'} Rs. {tx.amount.toLocaleString()}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="bottom-spacer" />
      <BottomNav />
    </div>
  );
}
