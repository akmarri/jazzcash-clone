import Header from '../../components/Header';
import BottomNav from '../../components/BottomNav';
import { useApp } from '../../context/useApp';
import './QRPay.css';

export default function QRPay() {
  const { state } = useApp();

  return (
    <div className="qr-page">
      <Header title="QR Pay" showBack />

      <div className="qr-content">
        <div className="qr-tabs">
          <button className="qr-tab active">My QR Code</button>
          <button className="qr-tab">Scan QR</button>
        </div>

        <div className="qr-card">
          <div className="qr-user-info">
            <div className="qr-avatar">
              {state.user?.name?.charAt(0) || 'A'}
            </div>
            <h3 className="qr-name">{state.user?.name || 'Abdullah'}</h3>
            <p className="qr-phone">{state.user?.phone || '03XX-XXXXXXX'}</p>
          </div>

          <div className="qr-code-container">
            <div className="qr-code">
              <svg viewBox="0 0 200 200" className="qr-svg">
                <rect x="10" y="10" width="50" height="50" fill="#1A1A2E" rx="4"/>
                <rect x="15" y="15" width="40" height="40" fill="white" rx="2"/>
                <rect x="22" y="22" width="26" height="26" fill="#DC1F28" rx="2"/>

                <rect x="140" y="10" width="50" height="50" fill="#1A1A2E" rx="4"/>
                <rect x="145" y="15" width="40" height="40" fill="white" rx="2"/>
                <rect x="152" y="22" width="26" height="26" fill="#DC1F28" rx="2"/>

                <rect x="10" y="140" width="50" height="50" fill="#1A1A2E" rx="4"/>
                <rect x="15" y="145" width="40" height="40" fill="white" rx="2"/>
                <rect x="22" y="152" width="26" height="26" fill="#DC1F28" rx="2"/>

                <rect x="70" y="10" width="8" height="8" fill="#1A1A2E"/>
                <rect x="86" y="10" width="8" height="8" fill="#1A1A2E"/>
                <rect x="102" y="10" width="8" height="8" fill="#1A1A2E"/>
                <rect x="118" y="10" width="8" height="8" fill="#1A1A2E"/>

                <rect x="70" y="26" width="8" height="8" fill="#1A1A2E"/>
                <rect x="94" y="26" width="8" height="8" fill="#1A1A2E"/>
                <rect x="118" y="26" width="8" height="8" fill="#1A1A2E"/>

                <rect x="78" y="42" width="8" height="8" fill="#1A1A2E"/>
                <rect x="102" y="42" width="8" height="8" fill="#1A1A2E"/>
                <rect x="126" y="42" width="8" height="8" fill="#1A1A2E"/>

                <rect x="10" y="70" width="8" height="8" fill="#1A1A2E"/>
                <rect x="26" y="70" width="8" height="8" fill="#1A1A2E"/>
                <rect x="50" y="70" width="8" height="8" fill="#1A1A2E"/>
                <rect x="70" y="70" width="8" height="8" fill="#DC1F28"/>
                <rect x="86" y="70" width="8" height="8" fill="#1A1A2E"/>
                <rect x="110" y="70" width="8" height="8" fill="#1A1A2E"/>
                <rect x="130" y="70" width="8" height="8" fill="#DC1F28"/>
                <rect x="150" y="70" width="8" height="8" fill="#1A1A2E"/>
                <rect x="170" y="70" width="8" height="8" fill="#1A1A2E"/>

                <rect x="18" y="86" width="8" height="8" fill="#1A1A2E"/>
                <rect x="42" y="86" width="8" height="8" fill="#1A1A2E"/>
                <rect x="58" y="86" width="8" height="8" fill="#DC1F28"/>
                <rect x="78" y="86" width="8" height="8" fill="#1A1A2E"/>
                <rect x="94" y="86" width="8" height="8" fill="#DC1F28"/>
                <rect x="118" y="86" width="8" height="8" fill="#1A1A2E"/>
                <rect x="142" y="86" width="8" height="8" fill="#DC1F28"/>
                <rect x="162" y="86" width="8" height="8" fill="#1A1A2E"/>
                <rect x="182" y="86" width="8" height="8" fill="#1A1A2E"/>

                <rect x="10" y="102" width="8" height="8" fill="#1A1A2E"/>
                <rect x="34" y="102" width="8" height="8" fill="#DC1F28"/>
                <rect x="50" y="102" width="8" height="8" fill="#1A1A2E"/>
                <rect x="70" y="102" width="8" height="8" fill="#1A1A2E"/>
                <rect x="90" y="102" width="8" height="8" fill="#DC1F28"/>
                <rect x="110" y="102" width="8" height="8" fill="#1A1A2E"/>
                <rect x="130" y="102" width="8" height="8" fill="#1A1A2E"/>
                <rect x="154" y="102" width="8" height="8" fill="#DC1F28"/>
                <rect x="174" y="102" width="8" height="8" fill="#1A1A2E"/>

                <rect x="22" y="118" width="8" height="8" fill="#1A1A2E"/>
                <rect x="46" y="118" width="8" height="8" fill="#1A1A2E"/>
                <rect x="66" y="118" width="8" height="8" fill="#DC1F28"/>
                <rect x="86" y="118" width="8" height="8" fill="#1A1A2E"/>
                <rect x="106" y="118" width="8" height="8" fill="#1A1A2E"/>
                <rect x="126" y="118" width="8" height="8" fill="#DC1F28"/>
                <rect x="146" y="118" width="8" height="8" fill="#1A1A2E"/>
                <rect x="170" y="118" width="8" height="8" fill="#1A1A2E"/>

                <rect x="70" y="140" width="8" height="8" fill="#1A1A2E"/>
                <rect x="86" y="140" width="8" height="8" fill="#DC1F28"/>
                <rect x="110" y="140" width="8" height="8" fill="#1A1A2E"/>
                <rect x="130" y="140" width="8" height="8" fill="#1A1A2E"/>
                <rect x="150" y="140" width="8" height="8" fill="#DC1F28"/>
                <rect x="170" y="140" width="8" height="8" fill="#1A1A2E"/>

                <rect x="78" y="156" width="8" height="8" fill="#1A1A2E"/>
                <rect x="98" y="156" width="8" height="8" fill="#DC1F28"/>
                <rect x="118" y="156" width="8" height="8" fill="#1A1A2E"/>
                <rect x="142" y="156" width="8" height="8" fill="#1A1A2E"/>
                <rect x="162" y="156" width="8" height="8" fill="#DC1F28"/>
                <rect x="182" y="156" width="8" height="8" fill="#1A1A2E"/>

                <rect x="70" y="174" width="8" height="8" fill="#1A1A2E"/>
                <rect x="90" y="174" width="8" height="8" fill="#1A1A2E"/>
                <rect x="110" y="174" width="8" height="8" fill="#DC1F28"/>
                <rect x="134" y="174" width="8" height="8" fill="#1A1A2E"/>
                <rect x="154" y="174" width="8" height="8" fill="#1A1A2E"/>
                <rect x="174" y="174" width="8" height="8" fill="#DC1F28"/>

                <rect x="140" y="140" width="50" height="50" fill="none" stroke="#1A1A2E" strokeWidth="3" rx="4" strokeDasharray="8,4"/>
              </svg>
            </div>
          </div>

          <p className="qr-instruction">Show this QR code to receive payments</p>

          <div className="qr-actions">
            <button className="qr-action-btn">
              <span>📥</span> Save QR
            </button>
            <button className="qr-action-btn">
              <span>📤</span> Share
            </button>
          </div>
        </div>
      </div>

      <div className="bottom-spacer" />
      <BottomNav />
    </div>
  );
}
