import React, { useState } from 'react';
import { User, Lock, BookOpen } from 'lucide-react';

export default function LoginForm({ onLogin }) {
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (credentials.email && credentials.password) {
      onLogin(credentials);
    }
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <div className="card" style={{ width: '400px', maxWidth: '90%' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div className="logo" style={{ justifyContent: 'center', marginBottom: '16px' }}>
              <BookOpen size={32} />
              <span>Student Portal</span>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '14px' }}>Sign in to access your assignments</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ position: 'relative', marginBottom: '16px' }}>
              <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
              <input
                className="input"
                type="email"
                placeholder="Email address"
                value={credentials.email}
                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                style={{ paddingLeft: '44px' }}
                required
              />
            </div>

            <div style={{ position: 'relative', marginBottom: '24px' }}>
              <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
              <input
                className="input"
                type="password"
                placeholder="Password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                style={{ paddingLeft: '44px' }}
                required
              />
            </div>

            <button className="button" type="submit" style={{ width: '100%', justifyContent: 'center' }}>
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}