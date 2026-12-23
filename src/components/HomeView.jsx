import { useRef, useState } from 'react';
import { SEED, formatINR } from '../data.js';
import AiRecommender from './AiRecommender.jsx';

export default function HomeView({ state, setState, navigate }) {
  const [tab, setTab] = useState('packages');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [maxBudget, setMaxBudget] = useState(999999);

  const [qhCity, setQhCity] = useState('');
  const [qhCheckin, setQhCheckin] = useState('');
  const [qfFrom, setQfFrom] = useState('');
  const [qfTo, setQfTo] = useState('');

  const [revName, setRevName] = useState('');
  const [revDest, setRevDest] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revMsg, setRevMsg] = useState('');

  const [cName, setCName] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cMessage, setCMessage] = useState('');
  const [cMsg, setCMsg] = useState('');

  const [lightboxItem, setLightboxItem] = useState(null);
  const dialogRef = useRef(null);

  const filteredPackages = state.packages.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchQ = !q || p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q);
    const matchCat = category === 'All' || p.category === category;
    return matchQ && matchCat && p.price <= maxBudget;
  });

  const openLightbox = (item) => {
    setLightboxItem(item);
    dialogRef.current?.showModal();
  };

  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleCardLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  const submitReview = (e) => {
    e.preventDefault();
    const newRev = {
      id: 'rev-' + Date.now(),
      name: revName.trim(),
      destination: revDest.trim(),
      rating: Number(revRating),
      comment: revComment.trim()
    };
    setState((prev) => ({ ...prev, reviews: [newRev, ...prev.reviews] }));
    setRevName(''); setRevDest(''); setRevRating(5); setRevComment('');
    setRevMsg('Thank you! Your review has been published.');
  };

  const submitContact = (e) => {
    e.preventDefault();
    const newMsg = {
      id: 'msg-' + Date.now(),
      name: cName.trim(),
      email: cEmail.trim(),
      message: cMessage.trim(),
      createdAt: new Date().toISOString()
    };
    setState((prev) => ({ ...prev, messages: [...prev.messages, newMsg] }));
    setCName(''); setCEmail(''); setCMessage('');
    setCMsg('Message received! Our travel desk will reply shortly.');
  };

  return (
    <>
      <section className="hero">
        <div className="hero-orbit" aria-hidden="true">
          <div className="orbit-ring" />
          <div className="orbit-ring" />
        </div>
        <div className="container fade-up">
          <h1>Travel, <em>simplified.</em></h1>
          <p>Curated holidays, hotels, and flights — designed around effortless booking.</p>

          <div className="search-widget">
            <div className="tabs" role="tablist">
              {[
                ['packages', 'Holiday Packages', <svg key="i1" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>],
                ['hotels', 'Hotels', <svg key="i2" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4"/></svg>],
                ['flights', 'Flights', <svg key="i3" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>]
              ].map(([key, label, icon]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={tab === key}
                  className={`tab-btn${tab === key ? ' active' : ''}`}
                  onClick={() => setTab(key)}
                >
                  {icon}
                  {label}
                </button>
              ))}
            </div>

            {tab === 'packages' && (
              <form className="form-row" onSubmit={(e) => e.preventDefault()}>
                <div className="field">
                  <label htmlFor="search-query">Destination</label>
                  <input id="search-query" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Goa, Manali, Bali, Dubai..." />
                </div>
                <div className="field">
                  <label htmlFor="filter-category">Category</label>
                  <select id="filter-category" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="All">All Categories</option>
                    <option value="Beach">Beach</option>
                    <option value="Mountain">Mountain</option>
                    <option value="Heritage">Heritage</option>
                    <option value="Nature">Nature</option>
                    <option value="International">International</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="filter-budget">Max Budget</label>
                  <select id="filter-budget" value={maxBudget} onChange={(e) => setMaxBudget(Number(e.target.value))}>
                    <option value={999999}>Any Budget</option>
                    <option value={15000}>Under ₹15,000</option>
                    <option value={25000}>Under ₹25,000</option>
                    <option value={60000}>Under ₹60,000</option>
                  </select>
                </div>
                <button className="btn btn-orange" type="submit">Search Packages</button>
              </form>
            )}

            {tab === 'hotels' && (
              <form
                className="form-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  navigate('booking', { prefill: { city: qhCity, checkin: qhCheckin } });
                }}
              >
                <div className="field">
                  <label htmlFor="qh-city">City</label>
                  <input id="qh-city" value={qhCity} onChange={(e) => setQhCity(e.target.value)} placeholder="Goa, Manali, Jaipur, Dubai" />
                </div>
                <div className="field">
                  <label htmlFor="qh-checkin">Check-In</label>
                  <input id="qh-checkin" type="date" value={qhCheckin} onChange={(e) => setQhCheckin(e.target.value)} />
                </div>
                <button className="btn btn-orange" type="submit">Find Hotels</button>
              </form>
            )}

            {tab === 'flights' && (
              <form
                className="form-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  navigate('booking', { prefill: { from: qfFrom, to: qfTo } });
                }}
              >
                <div className="field">
                  <label htmlFor="qf-from">From</label>
                  <input id="qf-from" value={qfFrom} onChange={(e) => setQfFrom(e.target.value)} placeholder="Delhi, Mumbai..." />
                </div>
                <div className="field">
                  <label htmlFor="qf-to">To</label>
                  <input id="qf-to" value={qfTo} onChange={(e) => setQfTo(e.target.value)} placeholder="Goa, Dubai..." />
                </div>
                <button className="btn btn-orange" type="submit">Search Flights</button>
              </form>
            )}
          </div>

          <div className="filter-pills" role="group" aria-label="Quick category filter">
            {['All', 'Beach', 'Mountain', 'Heritage', 'Nature', 'International'].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pill-chip${category === cat ? ' active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="container">
        <section id="destinations" className="section">
          <div className="section-head">
            <h2>Popular Destinations &amp; Tour Packages</h2>
            <span className="muted">{filteredPackages.length} package(s) found</span>
          </div>
          {filteredPackages.length ? (
            <div className="grid">
              {filteredPackages.map((p, idx) => (
                <article
                  key={p.id}
                  className="card"
                  style={{ animationDelay: `${idx * 60}ms` }}
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                >
                  <div className="card-media">
                    <img className="card-img" src={p.image} alt={p.title} />
                    <div className="card-media-overlay">
                      <span className="glass-pill">{p.category}</span>
                      <span className="glass-pill">★ {p.rating}</span>
                    </div>
                  </div>
                  <div className="card-body">
                    <h3 style={{ margin: 0, fontSize: '1.12rem', letterSpacing: '-0.02em' }}>{p.title}</h3>
                    <div className="card-meta">
                      <span>{p.location}</span>
                      <span>{p.duration}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)' }}>{p.summary}</p>
                    <div className="card-actions">
                      <span className="price">{formatINR(p.price)}</span>
                      <button className="btn btn-sm" type="button" onClick={() => navigate('package', { pkgId: p.id })}>
                        Explore &rarr;
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="panel">No packages match your filters. Try a higher budget or "All Categories".</p>
          )}
        </section>

        <AiRecommender packages={state.packages} navigate={navigate} />

        <section id="gallery" className="section">
          <div className="section-head">
            <h2>Travel Photo Gallery</h2>
            <span className="muted">Click any photo to enlarge</span>
          </div>
          <div className="gallery-grid">
            {SEED.gallery.map((g, idx) => (
              <div
                key={idx}
                className="gallery-item"
                tabIndex={0}
                role="button"
                aria-label={`View ${g.title}`}
                onClick={() => openLightbox(g)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(g);
                  }
                }}
              >
                <img src={g.url} alt={g.title} />
                <div className="gallery-caption">{g.title}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="reviews" className="section">
          <div className="section-head">
            <h2>Traveler Reviews &amp; Ratings</h2>
          </div>
          <div className="two-col">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {state.reviews.slice(0, 6).map((r) => (
                <article key={r.id} className="panel">
                  <div className="card-meta">
                    <strong>{r.name}</strong>
                    <span>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--accent)', margin: '0.2rem 0 0.4rem' }}>
                    {r.destination}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.92rem' }}>{r.comment}</p>
                </article>
              ))}
            </div>

            <form className="panel" onSubmit={submitReview}>
              <h3 style={{ marginTop: 0 }}>Share Your Experience</h3>
              <div className="field">
                <label htmlFor="rev-name">Your Name</label>
                <input id="rev-name" required value={revName} onChange={(e) => setRevName(e.target.value)} placeholder="e.g. Ananya Verma" />
              </div>
              <div className="field" style={{ marginTop: '0.75rem' }}>
                <label htmlFor="rev-dest">Package / Destination</label>
                <input id="rev-dest" required value={revDest} onChange={(e) => setRevDest(e.target.value)} placeholder="e.g. Goa Beach Escape" />
              </div>
              <div className="field" style={{ marginTop: '0.75rem' }}>
                <label htmlFor="rev-rating">Rating</label>
                <select id="rev-rating" value={revRating} onChange={(e) => setRevRating(Number(e.target.value))}>
                  <option value={5}>5 ★ — Excellent</option>
                  <option value={4}>4 ★ — Very Good</option>
                  <option value={3}>3 ★ — Good</option>
                  <option value={2}>2 ★ — Fair</option>
                  <option value={1}>1 ★ — Poor</option>
                </select>
              </div>
              <div className="field" style={{ marginTop: '0.75rem' }}>
                <label htmlFor="rev-comment">Review</label>
                <textarea id="rev-comment" rows="3" required value={revComment} onChange={(e) => setRevComment(e.target.value)} placeholder="How was your trip?" />
              </div>
              <button className="btn" type="submit" style={{ marginTop: '0.9rem' }}>Post Review</button>
              {revMsg && <div className="alert alert-success">{revMsg}</div>}
            </form>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="section-head">
            <h2>Contact Us</h2>
          </div>
          <form className="panel" style={{ maxWidth: '640px' }} onSubmit={submitContact}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="c-name">Name</label>
                <input id="c-name" required value={cName} onChange={(e) => setCName(e.target.value)} placeholder="Full name" />
              </div>
              <div className="field">
                <label htmlFor="c-email">Email</label>
                <input id="c-email" type="email" required value={cEmail} onChange={(e) => setCEmail(e.target.value)} placeholder="you@example.com" />
              </div>
            </div>
            <div className="field" style={{ marginTop: '0.75rem' }}>
              <label htmlFor="c-message">Message</label>
              <textarea id="c-message" rows="3" required value={cMessage} onChange={(e) => setCMessage(e.target.value)} placeholder="Ask about custom itineraries, group discounts..." />
            </div>
            <button className="btn btn-orange" type="submit" style={{ marginTop: '0.9rem' }}>Send Message</button>
            {cMsg && <div className="alert alert-success">{cMsg}</div>}
          </form>
        </section>
      </main>

      <dialog ref={dialogRef}>
        {lightboxItem && (
          <>
            <img src={lightboxItem.url} alt={lightboxItem.title} style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: '10px' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
              <strong>{lightboxItem.title}</strong>
              <button className="btn btn-sm btn-outline" type="button" onClick={() => dialogRef.current?.close()}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
