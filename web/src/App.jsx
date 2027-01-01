import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './Layout.jsx';
import { NAV } from './nav.js';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Placeholder from './pages/Placeholder.jsx';

function readSession() {
  try {
    return JSON.parse(localStorage.getItem('session'));
  } catch {
    return null;
  }
}

export default function App() {
  const [session, setSession] = useState(readSession);

  function login(data) {
    const next = { token: data.token, user: data.user };
    localStorage.setItem('session', JSON.stringify(next));
    setSession(next);
  }

  function logout() {
    localStorage.removeItem('session');
    setSession(null);
  }

  if (!session) {
    return (
      <Routes>
        <Route path="/login" element={<Login onLogin={login} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  const { user } = session;

  return (
    <Routes>
      <Route element={<Layout user={user} onLogout={logout} />}>
        <Route path="/" element={<Dashboard user={user} />} />
        {NAV[user.role].slice(1).map((item) => (
          <Route key={item.path} path={item.path} element={<Placeholder title={item.label} />} />
        ))}
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}