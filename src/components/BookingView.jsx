import { useState } from 'react';
import { SEED, formatINR } from '../data.js';

export default function BookingView({ state, setState, prefill, navigate }) {
  const today = new Date().toISOString().slice(0, 10);
  const matchedHotel = prefill?.city
    ? SEED.hotels.find((h) => h.city.toLowerCase().includes(prefill.city.trim().toLowerCase()))
    : null;

  const [hotelId, setHotelId] = useState(matchedHotel?.id || SEED.hotels[0].id);
  const [checkin, setCheckin] = useState(prefill?.checkin || today);
  const [nights, setNights] = useState(2);
  const [guests, setGuests] = useState(2);
  const [hotelMsg, setHotelMsg] = useState(null);

  const [fltFrom, setFltFrom] = useState(prefill?.from || '');
  const [fltTo, setFltTo] = useState(prefill?.to || '');
  const [fltDate, setFltDate] = useState(today);
  const [flightMsg, setFlightMsg] = useState(null);

  const selectedHotel = SEED.hotels.find((h) => h.id === hotelId) || SEED.hotels[0];
  const estimatedTotal = selectedHotel.pricePerNight * Math.max(1, Number(nights) || 1);

  const filteredFlights = SEED.flights.filter((f) =>
    (!fltFrom.trim() || f.from.toLowerCase().includes(fltFrom.trim().toLowerCase())) &&
    (!fltTo.trim() || f.to.toLowerCase().includes(fltTo.trim().toLowerCase()))
  );

  const bookHotel = (e) => {
    e.preventDefault();
    if (!state.currentUser) {
      setHotelMsg({ type: 'error', text: 'Please login first to book a hotel.' });
      return;
    }
    const booking = {
      id: 'bk-' + Date.now(),
      type: 'Hotel',
      item: `${selectedHotel.name} (${nights}N, ${guests}G)`,
      userEmail: state.currentUser.email,
      date: checkin,
      amount: estimatedTotal,
      status: 'Confirmed'
    };
    setState((prev) => ({ ...prev, bookings: [...prev.bookings, booking] }));
    setHotelMsg({ type: 'success', text: `Booked ${selectedHotel.name} for ${formatINR(estimatedTotal)}!` });
  };

  const bookFlight = (f) => {
    if (!state.currentUser) {
      setFlightMsg({ type: 'error', text: 'Please login first to book a flight.' });
      return;
    }
    const booking = {
      id: 'bk-' + Date.now(),
      type: 'Flight',
      item: `${f.airline}: ${f.from} → ${f.to}`,
      userEmail: state.currentUser.email,
      date: fltDate || today,
      amount: f.price,
      status: 'Confirmed'
    };
    setState((prev) => ({ ...prev, bookings: [...prev.bookings, booking] }));
    setFlightMsg({ type: 'success', text: `Flight ${f.airline} booked!` });
  };

  const cancelBooking = (id) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) => (b.id === id ? { ...b, status: 'Cancelled' } : b))
    }));
  };

  const myBookings = state.currentUser
    ? state.bookings.filter((b) => b.userEmail === state.currentUser.email)
    : [];

  return (
    <main className="container">
      <section id="hotels" className="section">
        <div className="section-head"><h2>Hotel Booking</h2></div>
        <form className="panel form-row" onSubmit={bookHotel}>
          <div className="field">
            <label htmlFor="hotel-select">Select Hotel</label>
            <select id="hotel-select" value={hotelId} onChange={(e) => setHotelId(e.target.value)}>
              {SEED.hotels.map((h) => (
                <option key={h.id} value={h.id}>{h.name} ({h.city}) — {formatINR(h.pricePerNight)}/night</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="hotel-checkin">Check-In</label>
            <input id="hotel-checkin" type="date" required value={checkin} onChange={(e) => setCheckin(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="hotel-nights">Nights</label>
            <input id="hotel-nights" type="number" min="1" max="30" required value={nights} onChange={(e) => setNights(Number(e.target.value))} />
          </div>
          <div className="field">
            <label htmlFor="hotel-guests">Guests</label>
            <input id="hotel-guests" type="number" min="1" max="10" required value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
          </div>
          <div className="field">
            <label>Estimated Total</label>
            <div className="price" style={{ padding: '0.55rem 0' }}>{formatINR(estimatedTotal)}</div>
          </div>
          <button className="btn btn-orange" type="submit">Book Hotel</button>
        </form>
        {hotelMsg && (
          <div className={`alert alert-${hotelMsg.type}`}>
            {hotelMsg.text}{' '}
            {hotelMsg.type === 'error' && <a href="#auth" onClick={(e) => { e.preventDefault(); navigate('auth'); }}>Login</a>}
          </div>
        )}
      </section>

      <section id="flights" className="section">
        <div className="section-head"><h2>Flight Booking</h2></div>
        <form className="panel form-row" style={{ marginBottom: '1.25rem' }} onSubmit={(e) => e.preventDefault()}>
          <div className="field">
            <label htmlFor="flt-from">From</label>
            <input id="flt-from" value={fltFrom} onChange={(e) => setFltFrom(e.target.value)} placeholder="Delhi, Mumbai..." />
          </div>
          <div className="field">
            <label htmlFor="flt-to">To</label>
            <input id="flt-to" value={fltTo} onChange={(e) => setFltTo(e.target.value)} placeholder="Goa, Dubai..." />
          </div>
          <div className="field">
            <label htmlFor="flt-date">Departure</label>
            <input id="flt-date" type="date" value={fltDate} onChange={(e) => setFltDate(e.target.value)} />
          </div>
          <button className="btn" type="submit">Filter Flights</button>
        </form>

        {filteredFlights.length ? (
          <div className="grid">
            {filteredFlights.map((f) => (
              <article key={f.id} className="card">
                <div className="card-body">
                  <div className="card-meta">
                    <span className="badge">{f.airline}</span>
                    <span>{f.duration}</span>
                  </div>
                  <h3 style={{ margin: '0.25rem 0' }}>{f.from} &rarr; {f.to}</h3>
                  <div className="card-meta"><span>Departs: {f.depart}</span></div>
                  <div className="card-actions">
                    <span className="price">{formatINR(f.price)}</span>
                    <button className="btn btn-sm btn-orange" type="button" onClick={() => bookFlight(f)}>Book Flight</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="panel">No matching flights found. Clear filters to view all routes.</p>
        )}

        {flightMsg && (
          <div className={`alert alert-${flightMsg.type}`}>
            {flightMsg.text}{' '}
            {flightMsg.type === 'error' && <a href="#auth" onClick={(e) => { e.preventDefault(); navigate('auth'); }}>Login</a>}
          </div>
        )}
      </section>

      <section id="my-bookings" className="section">
        <div className="section-head"><h2>My Bookings</h2></div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Details</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {myBookings.length ? myBookings.map((b) => (
                <tr key={b.id}>
                  <td><span className="badge">{b.type}</span></td>
                  <td>{b.item}</td>
                  <td>{b.date}</td>
                  <td>{formatINR(b.amount)}</td>
                  <td>{b.status}</td>
                  <td>
                    <button className="btn btn-sm btn-danger" type="button" onClick={() => cancelBooking(b.id)}>Cancel</button>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="6">{state.currentUser ? 'No bookings yet.' : 'Login to view your bookings.'}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
