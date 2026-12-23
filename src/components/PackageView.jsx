import { useState } from 'react';
import { formatINR } from '../data.js';

export default function PackageView({ state, setState, pkgId, navigate }) {
  const [msg, setMsg] = useState(null);
  const pkg = state.packages.find((p) => p.id === pkgId) || state.packages[0];

  if (!pkg) return <main className="container section"><p className="panel">No package found.</p></main>;

  const pkgReviews = state.reviews.filter((r) =>
    r.destination.toLowerCase().includes(pkg.title.toLowerCase()) ||
    pkg.title.toLowerCase().includes(r.destination.toLowerCase())
  );

  const bookPackage = () => {
    if (!state.currentUser) {
      setMsg({ type: 'error', text: 'Please login first to book this package.' });
      return;
    }
    const booking = {
      id: 'bk-' + Date.now(),
      type: 'Package',
      item: pkg.title,
      userEmail: state.currentUser.email,
      date: new Date().toISOString().slice(0, 10),
      amount: pkg.price,
      status: 'Confirmed'
    };
    setState((prev) => ({ ...prev, bookings: [...prev.bookings, booking] }));
    setMsg({ type: 'success', text: 'Package booked! View it in Hotels & Flights → My Bookings.' });
  };

  return (
    <main className="container section">
      <div className="panel">
        <div className="two-col">
          <img src={pkg.image} alt={pkg.title} style={{ borderRadius: 'var(--radius)', width: '100%', maxHeight: '340px', objectFit: 'cover' }} />
          <div>
            <span className="badge">{pkg.category}</span>
            <h1 style={{ margin: '0.5rem 0' }}>{pkg.title}</h1>
            <p className="muted">{pkg.location} &bull; {pkg.duration} &bull; ★ {pkg.rating}</p>
            <p>{pkg.summary}</p>
            <h3>Inclusions</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.45rem' }}>
              {pkg.inclusions.map((inc, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <span className="price" style={{ fontSize: '1.5rem' }}>
                {formatINR(pkg.price)} <small style={{ fontSize: '0.8rem', fontWeight: 400 }}>/ person</small>
              </span>
              <button className="btn btn-orange" type="button" onClick={bookPackage}>Book This Package</button>
            </div>
            {msg && (
              <div className={`alert alert-${msg.type}`}>
                {msg.text}{' '}
                {msg.type === 'error' && (
                  <a href="#auth" onClick={(e) => { e.preventDefault(); navigate('auth'); }}>Go to Login</a>
                )}
                {msg.type === 'success' && (
                  <a href="#booking" onClick={(e) => { e.preventDefault(); navigate('booking'); }}>View Bookings</a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <h2>Day-by-Day Travel Itinerary</h2>
        </div>
        <ul style={{ padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
          {pkg.itinerary.map((day, idx) => (
            <li key={idx} className="panel" style={{ listStyle: 'none', display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
              <span className="badge" style={{ flexShrink: 0 }}>Day {idx + 1}</span>
              <span>{day.replace(/^Day \d+:\s*/i, '')}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Traveler Reviews</h2>
        </div>
        <div className="grid">
          {pkgReviews.length ? (
            pkgReviews.map((r) => (
              <article key={r.id} className="panel">
                <div className="card-meta">
                  <strong>{r.name}</strong>
                  <span>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                </div>
                <p style={{ margin: '0.5rem 0 0', fontSize: '0.92rem' }}>{r.comment}</p>
              </article>
            ))
          ) : (
            <p className="panel">No reviews for this package yet.</p>
          )}
        </div>
      </section>
    </main>
  );
}
