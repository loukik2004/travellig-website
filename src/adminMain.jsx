import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { SEED } from './data.js';
import AdminView from './components/AdminView.jsx';

const STORAGE_KEY = 'travel_explorer_mmt_v1';

const defaultState = () => ({
  users: [{ id: 'usr-demo', name: 'Demo Traveler', email: 'user@travel.com', password: 'user123', role: 'user' }],
  currentUser: null,
  packages: SEED.packages.slice(),
  bookings: [],
  reviews: SEED.reviews.slice(),
  messages: []
});

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState(), ...JSON.parse(raw) } : defaultState();
  } catch {
    return defaultState();
  }
}

function AdminApp() {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return <AdminView state={state} setState={setState} />;
}

createRoot(document.getElementById('admin-root')).render(
  <StrictMode>
    <AdminApp />
  </StrictMode>
);
