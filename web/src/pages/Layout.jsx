import { NavLink, Outlet } from 'react-router-dom';
import { NAV } from './nav.js';

export default function Layout({ user, onLogout }) {
  return (
    <div className="shell">
      <header className="topbar">
        <strong>FUTO Assignment System</strong>
        <button className="btn" onClick={onLogout}>Log out</button>
      </header>

      <nav className="nav">
        {NAV[user.role].map((item) => (
          <NavLink key={item.path} to={item.path} end={item.path === '/'}>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}