import { Link, Outlet } from 'react-router';
import './DashboardLayout.css';

export function DashboardLayout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <nav className="app-nav" aria-label="Primary navigation">
          <Link className="app-nav__link" to="/characters">
            Characters
          </Link>
          <Link className="app-nav__link" to="/about">
            About
          </Link>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
