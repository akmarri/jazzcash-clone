import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/useApp';
import Header from '../../components/Header';
import BottomNav from '../../components/BottomNav';
import SuccessModal from '../../components/SuccessModal';
import './BillPayments.css';

const billCategories = [
  { id: 'electricity', icon: '⚡', label: 'Electricity', companies: ['LESCO', 'FESCO', 'IESCO', 'MEPCO', 'K-Electric'] },
  { id: 'gas', icon: '🔥', label: 'Gas', companies: ['SNGPL', 'SSGC'] },
  { id: 'internet', icon: '🌐', label: 'Internet', companies: ['PTCL', 'Nayatel', 'StormFiber', 'Fiberlink'] },
  { id: 'water', icon: '💧', label: 'Water', companies: ['WASA Lahore', 'WASA Faisalabad'] },
  { id: 'education', icon: '🎓', label: 'Education', companies: ['HEC', 'Board Fees', 'University Dues'] },
  { id: 'cable', icon: '📺', label: 'Cable TV', companies: ['PTCL Smart TV', 'Cable Network'] },
];

export default function BillPayments() {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState('');
  const [referenceNo, setReferenceNo] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handlePay = () => {
    if (!selectedCompany) { setError('Please select a company'); return; }
    if (!referenceNo) { setError('Please enter reference/consumer number'); return; }
    if (!amount || Number(amount) <= 0) { setError('Please enter a valid amount'); return; }
    if (Number(amount) > state.balance) { setError('Insufficient balance'); return; }

    dispatch({
      type: 'PAY_BILL',
      payload: {
        name: `${selectedCompany}`,
        amount,
        reference: referenceNo,
      },
    });
    setShowSuccess(true);
  };

  return (
    <div className="bill-page">
      <Header title="Bill Payments" showBack />

      <div className="bill-content">
        {!selectedCategory ? (
          <div className="categories-section">
            <h3 className="bill-section-title">Select Category</h3>
            <div className="categories-grid">
              {billCategories.map((cat) => (
                <button
                  key={cat.id}
                  className="category-card"
                  onClick={() => setSelectedCategory(cat)}
                >
                  <span className="category-icon">{cat.icon}</span>
                  <span className="category-label">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="bill-form-section">
            <button className="back-to-categories" onClick={() => { setSelectedCategory(null); setSelectedCompany(''); setError(''); }}>
              ← Back to categories
            </button>

            <div className="selected-category-header">
              <span className="category-icon-lg">{selectedCategory.icon}</span>
              <h3>{selectedCategory.label}</h3>
            </div>

            <div className="bill-form">
              <div className="input-group">
                <label className="input-label">Company</label>
                <div className="company-options">
                  {selectedCategory.companies.map((company) => (
                    <button
                      key={company}
                      className={`company-option ${selectedCompany === company ? 'active' : ''}`}
                      onClick={() => { setSelectedCompany(company); setError(''); }}
                    >
                      {company}
                    </button>
                  ))}
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Reference / Consumer Number</label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    placeholder="Enter reference number"
                    value={referenceNo}
                    onChange={(e) => { setReferenceNo(e.target.value); setError(''); }}
                    className="input-field"
                  />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Amount (PKR)</label>
                <div className="input-wrapper">
                  <span className="input-prefix">Rs.</span>
                  <input
                    type="tel"
                    placeholder="0"
                    value={amount}
                    onChange={(e) => { setAmount(e.target.value.replace(/\D/g, '')); setError(''); }}
                    className="input-field"
                  />
                </div>
              </div>

              {error && <p className="bill-error">{error}</p>}

              <button className="pay-btn" onClick={handlePay}>
                Pay Bill
              </button>
            </div>
          </div>
        )}
      </div>

      <SuccessModal
        show={showSuccess}
        title="Bill Paid!"
        amount={amount}
        message={`${selectedCompany} bill paid successfully. Ref: ${referenceNo}`}
        onClose={() => { setShowSuccess(false); navigate('/dashboard'); }}
      />

      <div className="bottom-spacer" />
      <BottomNav />
    </div>
  );
}
