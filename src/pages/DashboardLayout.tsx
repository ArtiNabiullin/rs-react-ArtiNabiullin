import { Link, Outlet } from 'react-router';

export function DashboardLayout() {
  return (
    <>
      <header>
        <nav>
          <Link to="/characters">Characters</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
