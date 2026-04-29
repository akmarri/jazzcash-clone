import './SuccessModal.css';

export default function SuccessModal({ show, title, message, amount, onClose }) {
  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">✓</div>
        <h2 className="modal-title">{title}</h2>
        {amount && <p className="modal-amount">Rs. {Number(amount).toLocaleString()}</p>}
        <p className="modal-message">{message}</p>
        <button className="modal-btn" onClick={onClose}>Done</button>
      </div>
    </div>
  );
}
