import { createContext } from 'react';

export const AppContext = createContext(null);

export const initialState = {
  user: null,
  isAuthenticated: false,
  balance: 25750.00,
  transactions: [
    { id: 1, type: 'received', name: 'Ahmed Khan', amount: 5000, date: '2026-04-28', time: '14:30', phone: '0300-1234567' },
    { id: 2, type: 'sent', name: 'Sara Ali', amount: 2000, date: '2026-04-27', time: '10:15', phone: '0312-9876543' },
    { id: 3, type: 'bill', name: 'LESCO Electricity', amount: 4500, date: '2026-04-26', time: '09:00', reference: 'LESCO-2026-04' },
    { id: 4, type: 'topup', name: 'Jazz Prepaid', amount: 500, date: '2026-04-25', time: '18:45', phone: '0300-1234567' },
    { id: 5, type: 'received', name: 'Usman Tariq', amount: 15000, date: '2026-04-24', time: '11:20', phone: '0321-5551234' },
    { id: 6, type: 'sent', name: 'Fatima Noor', amount: 3500, date: '2026-04-23', time: '16:00', phone: '0333-7778899' },
    { id: 7, type: 'bill', name: 'PTCL Internet', amount: 3200, date: '2026-04-22', time: '08:30', reference: 'PTCL-2026-04' },
    { id: 8, type: 'topup', name: 'Zong Prepaid', amount: 1000, date: '2026-04-21', time: '20:10', phone: '0315-4443322' },
  ],
  contacts: [
    { id: 1, name: 'Ahmed Khan', phone: '0300-1234567', avatar: 'AK' },
    { id: 2, name: 'Sara Ali', phone: '0312-9876543', avatar: 'SA' },
    { id: 3, name: 'Usman Tariq', phone: '0321-5551234', avatar: 'UT' },
    { id: 4, name: 'Fatima Noor', phone: '0333-7778899', avatar: 'FN' },
    { id: 5, name: 'Hassan Raza', phone: '0345-1112233', avatar: 'HR' },
    { id: 6, name: 'Ayesha Malik', phone: '0301-6667788', avatar: 'AM' },
  ],
};

export function appReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, isAuthenticated: true, user: action.payload };
    case 'LOGOUT':
      return { ...state, isAuthenticated: false, user: null };
    case 'SEND_MONEY': {
      const { name, phone, amount } = action.payload;
      const newTransaction = {
        id: Date.now(),
        type: 'sent',
        name,
        phone,
        amount: Number(amount),
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().slice(0, 5),
      };
      return {
        ...state,
        balance: state.balance - Number(amount),
        transactions: [newTransaction, ...state.transactions],
      };
    }
    case 'PAY_BILL': {
      const { name, amount, reference } = action.payload;
      const newTransaction = {
        id: Date.now(),
        type: 'bill',
        name,
        amount: Number(amount),
        reference,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().slice(0, 5),
      };
      return {
        ...state,
        balance: state.balance - Number(amount),
        transactions: [newTransaction, ...state.transactions],
      };
    }
    case 'MOBILE_TOPUP': {
      const { name, phone, amount } = action.payload;
      const newTransaction = {
        id: Date.now(),
        type: 'topup',
        name,
        phone,
        amount: Number(amount),
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().slice(0, 5),
      };
      return {
        ...state,
        balance: state.balance - Number(amount),
        transactions: [newTransaction, ...state.transactions],
      };
    }
    default:
      return state;
  }
}
