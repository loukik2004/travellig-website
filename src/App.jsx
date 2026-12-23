import { useEffect, useState } from 'react';
import { SEED } from './data.js';
import HomeView from './components/HomeView.jsx';
import PackageView from './components/PackageView.jsx';
import BookingView from './components/BookingView.jsx';
import AuthView from './components/AuthView.jsx';

const STORAGE_KEY = 'travel_explorer_mmt_v1';

const defaultState = () => ({
  users: [
    { id: 'usr-demo', name: 'Demo Traveler', email: 'user@travel.com', password: 'user123', role: 'user' }
  ],
  currentUser: null,
  packages: SEED.packages.slice(),
  bookings: [],
  reviews: SEED.reviews.slice(),
  messages: []
});

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState(), ...JSON.parse(raw) } : defaultState();
  } catch {
    return defaultState();
  }
}

export default function App() {
  const [state, setState] = useState(loadInitialState);
  const [view, setView] = useState('home');
  const [selectedPkgId, setSelectedPkgId] = useState(null);
  const [bookingPrefill, setBookingPrefill] = useState({});
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const navigate = (nextView, options = {}) => {
    if (options.pkgId) setSelectedPkgId(options.pkgId);
    if (options.prefill) setBookingPrefill(options.prefill);
    setView(nextView);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const logout = () => setState((prev) => ({ ...prev, currentUser: null }));

  return (
    <>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); navigate('home'); }}>
            Wander
          </a>
          <button
            className="nav-toggle"
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            Menu
          </button>
          <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
            <li>
              <a href="#holidays" className={view === 'home' ? 'active' : ''} onClick={(e) => { e.preventDefault(); navigate('home'); }}>
                Holidays
              </a>
            </li>
            <li>
              <a href="#hotels" className={view === 'booking' ? 'active' : ''} onClick={(e) => { e.preventDefault(); navigate('booking'); }}>
                Hotels &amp; Flights
              </a>
            </li>
            <li>
              <a href="admin.html">Admin</a>
            </li>
          </ul>
          <div className="nav-user">
            {state.currentUser ? (
              <>
                <span>Hi, <strong>{state.currentUser.name}</strong></span>
                <button className="btn btn-sm btn-outline" type="button" onClick={logout}>Logout</button>
              </>
            ) : (
              <button className="btn btn-sm btn-orange" type="button" onClick={() => navigate('auth')}>
                Login / Register
              </button>
            )}
          </div>
        </div>
      </header>

      {view === 'home' && (
        <HomeView state={state} setState={setState} navigate={navigate} />
      )}
      {view === 'package' && (
        <PackageView state={state} setState={setState} pkgId={selectedPkgId} navigate={navigate} />
      )}
      {view === 'booking' && (
        <BookingView state={state} setState={setState} prefill={bookingPrefill} navigate={navigate} />
      )}
      {view === 'auth' && (
        <AuthView state={state} setState={setState} navigate={navigate} />
      )}

      <footer className="site-footer">
        <p>&copy; 2026 Wander — Minimal Travel Experience</p>
      </footer>
    </>
  );
}
