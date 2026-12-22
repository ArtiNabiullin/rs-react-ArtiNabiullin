import { NavLink, Outlet } from 'react-router';
import './DashboardLayout.css';

export function DashboardLayout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <nav className="app-nav" aria-label="Primary navigation">
          <NavLink className="app-nav__link" to="/characters">
            Characters
          </NavLink>
          <NavLink className="app-nav__link" to="/about">
            About
          </NavLink>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
