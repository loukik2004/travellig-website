import { useState } from 'react';

export default function AuthView({ state, setState, navigate }) {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginErr, setLoginErr] = useState('');

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regErr, setRegErr] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const user = state.users.find(
      (u) => u.email.toLowerCase() === loginEmail.trim().toLowerCase() && u.password === loginPassword
    );
    if (!user) {
      setLoginErr('Invalid email or password.');
      return;
    }
    setState((prev) => ({
      ...prev,
      currentUser: { id: user.id, name: user.name, email: user.email, role: user.role }
    }));
    navigate('home');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const email = regEmail.trim().toLowerCase();
    if (state.users.some((u) => u.email.toLowerCase() === email)) {
      setRegErr('An account with this email already exists.');
      return;
    }
    const newUser = { id: 'usr-' + Date.now(), name: regName.trim(), email, password: regPassword, role: 'user' };
    setState((prev) => ({
      ...prev,
      users: [...prev.users, newUser],
      currentUser: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
    }));
    navigate('home');
  };

  return (
    <main className="container section">
      <div className="two-col">
        <form className="panel" onSubmit={handleLogin}>
          <h2 style={{ marginTop: 0 }}>Login</h2>
          <p className="muted" style={{ fontSize: '0.85rem' }}>
            Demo User: <code>user@travel.com</code> / <code>user123</code>
          </p>
          <div className="field">
            <label htmlFor="login-email">Email</label>
            <input id="login-email" type="email" required value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <div className="field" style={{ marginTop: '0.75rem' }}>
            <label htmlFor="login-password">Password</label>
            <input id="login-password" type="password" required value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="••••••••" />
          </div>
          <button className="btn" type="submit" style={{ marginTop: '1rem' }}>Login</button>
          {loginErr && <div className="alert alert-error">{loginErr}</div>}
        </form>

        <form className="panel" onSubmit={handleRegister}>
          <h2 style={{ marginTop: 0 }}>Create Account</h2>
          <div className="field">
            <label htmlFor="reg-name">Full Name</label>
            <input id="reg-name" required value={regName} onChange={(e) => setRegName(e.target.value)} placeholder="Your full name" />
          </div>
          <div className="field" style={{ marginTop: '0.75rem' }}>
            <label htmlFor="reg-email">Email</label>
            <input id="reg-email" type="email" required value={regEmail} onChange={(e) => setRegEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <div className="field" style={{ marginTop: '0.75rem' }}>
            <label htmlFor="reg-password">Password</label>
            <input id="reg-password" type="password" minLength={4} required value={regPassword} onChange={(e) => setRegPassword(e.target.value)} placeholder="Minimum 4 characters" />
          </div>
          <button className="btn btn-orange" type="submit" style={{ marginTop: '1rem' }}>Register</button>
          {regErr && <div className="alert alert-error">{regErr}</div>}
        </form>
      </div>
    </main>
  );
}
