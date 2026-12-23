import { useState } from 'react';
import { SEED, formatINR } from '../data.js';

const ADMIN_EMAIL = 'admin@wander.com';
const ADMIN_PASS = 'admin123';
const ADMIN_SESSION_KEY = 'wander_admin_session';

export default function AdminView({ state, setState }) {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(ADMIN_SESSION_KEY) === '1');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authErr, setAuthErr] = useState('');

  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('Beach');
  const [price, setPrice] = useState('');

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASS) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      setAuthed(true);
      setAuthErr('');
      return;
    }
    setAuthErr('Access denied. Invalid admin email or password.');
  };

  const handleAdminLogout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setAuthed(false);
    setEmail('');
    setPassword('');
  };

  const addPackage = (e) => {
    e.preventDefault();
    const newPkg = {
      id: 'pkg-' + Date.now(),
      title: title.trim(),
      location: location.trim(),
      category,
      duration: '4 Days / 3 Nights',
      price: Number(price),
      rating: 4.5,
      image: SEED.gallery[0].url,
      summary: 'Custom tour package added by admin.',
      inclusions: ['Hotel Stay', 'Daily Breakfast', 'Sightseeing'],
      itinerary: ['Day 1: Arrival & Check-in', 'Day 2: Local Sightseeing', 'Day 3: Leisure', 'Day 4: Departure']
    };
    setState((prev) => ({ ...prev, packages: [newPkg, ...prev.packages] }));
    setTitle(''); setLocation(''); setPrice('');
  };

  return (
    <>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="index.html">Wander <span className="badge">Admin</span></a>
          <div className="nav-user">
            <a className="btn btn-sm btn-outline" href="index.html">Back to Site</a>
            {authed && (
              <button className="btn btn-sm btn-danger" type="button" onClick={handleAdminLogout}>
                Sign Out
              </button>
            )}
          </div>
        </div>
      </header>

      {!authed ? (
        <main className="container section">
          <form className="panel" style={{ maxWidth: '420px', margin: '2rem auto' }} onSubmit={handleAdminLogin}>
            <h1 style={{ marginTop: 0, fontSize: '1.6rem' }}>Admin Sign In</h1>
            <p className="muted" style={{ fontSize: '0.88rem' }}>
              Restricted portal. Enter the administrator email and password.
            </p>
            <div className="field">
              <label htmlFor="adm-email">Admin Email</label>
              <input
                id="adm-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@wander.com"
              />
            </div>
            <div className="field" style={{ marginTop: '0.85rem' }}>
              <label htmlFor="adm-pass">Password</label>
              <input
                id="adm-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            <button className="btn btn-orange" type="submit" style={{ marginTop: '1.1rem', width: '100%' }}>
              Unlock Admin Panel
            </button>
            {authErr && <div className="alert alert-error">{authErr}</div>}
          </form>
        </main>
      ) : (
        <main className="container section">
          <h1>Admin Dashboard</h1>

          <section className="section">
            <div className="section-head"><h2>Manage Tour Packages</h2></div>
            <form className="panel form-row" style={{ marginBottom: '1rem' }} onSubmit={addPackage}>
              <div className="field">
                <label htmlFor="pkg-title">Title</label>
                <input id="pkg-title" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Kashmir Tulip Tour" />
              </div>
              <div className="field">
                <label htmlFor="pkg-loc">Location</label>
                <input id="pkg-loc" required value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Srinagar, India" />
              </div>
              <div className="field">
                <label htmlFor="pkg-cat">Category</label>
                <select id="pkg-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="Beach">Beach</option>
                  <option value="Mountain">Mountain</option>
                  <option value="Heritage">Heritage</option>
                  <option value="Nature">Nature</option>
                  <option value="International">International</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="pkg-price">Price (₹)</label>
                <input id="pkg-price" type="number" min="500" required value={price} onChange={(e) => setPrice(e.target.value)} placeholder="19999" />
              </div>
              <button className="btn btn-orange" type="submit">Add Package</button>
            </form>

            <div className="table-wrap">
              <table>
                <thead><tr><th>Title</th><th>Location</th><th>Category</th><th>Price</th><th>Action</th></tr></thead>
                <tbody>
                  {state.packages.map((p) => (
                    <tr key={p.id}>
                      <td>{p.title}</td>
                      <td>{p.location}</td>
                      <td>{p.category}</td>
                      <td>{formatINR(p.price)}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          type="button"
                          onClick={() => setState((prev) => ({ ...prev, packages: prev.packages.filter((x) => x.id !== p.id) }))}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="section">
            <div className="section-head"><h2>Manage Bookings</h2></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>User</th><th>Type</th><th>Item</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {state.bookings.length ? state.bookings.map((b) => (
                    <tr key={b.id}>
                      <td>{b.userEmail}</td>
                      <td>{b.type}</td>
                      <td>{b.item}</td>
                      <td>{formatINR(b.amount)}</td>
                      <td>{b.status}</td>
                      <td style={{ display: 'flex', gap: '0.4rem' }}>
                        <button
                          className="btn btn-sm"
                          type="button"
                          onClick={() => setState((prev) => ({
                            ...prev,
                            bookings: prev.bookings.map((x) => (x.id === b.id ? { ...x, status: 'Confirmed' } : x))
                          }))}
                        >
                          Confirm
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          type="button"
                          onClick={() => setState((prev) => ({
                            ...prev,
                            bookings: prev.bookings.filter((x) => x.id !== b.id)
                          }))}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan="6">No bookings yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="section">
            <div className="section-head"><h2>Manage Users</h2></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Action</th></tr></thead>
                <tbody>
                  {state.users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td><span className="badge">{u.role}</span></td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          type="button"
                          onClick={() => setState((prev) => ({ ...prev, users: prev.users.filter((x) => x.id !== u.id) }))}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="section">
            <div className="section-head"><h2>Contact Messages</h2></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Name</th><th>Email</th><th>Message</th></tr></thead>
                <tbody>
                  {state.messages.length ? state.messages.map((m) => (
                    <tr key={m.id}>
                      <td>{m.name}</td>
                      <td>{m.email}</td>
                      <td>{m.message}</td>
                    </tr>
                  )) : (
                    <tr><td colSpan="3">No contact messages yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      )}

      <footer className="site-footer">
        <p>&copy; 2026 Wander — Admin Portal</p>
      </footer>
    </>
  );
}
