# JazzCash Clone

A modern, responsive JazzCash mobile money transfer app clone built with React and Vite. This app replicates the core UI and user experience of JazzCash — Pakistan's leading mobile financial services platform.

![JazzCash Clone](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-8-purple) ![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **Login & Registration** — Secure authentication with MPIN
- **Dashboard** — Account balance, quick actions, promotions, and recent transactions
- **Send Money** — Transfer money to contacts with purpose tagging and quick amounts
- **Bill Payments** — Pay utility bills (electricity, gas, internet, water, education, cable)
- **Mobile Top-up** — Recharge prepaid mobile for Jazz, Telenor, Zong, and Ufone
- **QR Pay** — Personal QR code for receiving payments
- **Transaction History** — Filterable transaction log with summary stats
- **Profile & Settings** — Account info, security, linked accounts, and more

## Tech Stack

- **React 19** — UI framework
- **React Router v7** — Client-side routing with protected routes
- **Vite 8** — Fast build tooling
- **CSS** — Custom styling with CSS variables (JazzCash red theme)
- **Context + useReducer** — Lightweight state management

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── BottomNav     # Bottom navigation bar
│   ├── Header        # Page header with back button
│   └── SuccessModal  # Transaction success modal
├── context/          # State management
│   ├── appState.js   # Context, initial state, and reducer
│   ├── AppContext.jsx # Provider component
│   └── useApp.js     # Custom hook
├── pages/            # Page components
│   ├── Login/
│   ├── Register/
│   ├── Dashboard/
│   ├── SendMoney/
│   ├── BillPayments/
│   ├── MobileTopup/
│   ├── TransactionHistory/
│   ├── QRPay/
│   └── Profile/
├── App.jsx           # Root component with routing
├── main.jsx          # Entry point
└── index.css         # Global styles & CSS variables
```

## License

MIT
