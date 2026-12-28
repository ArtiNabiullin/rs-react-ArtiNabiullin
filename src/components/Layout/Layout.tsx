import { Outlet } from 'react-router';
import { Footer } from '../Footer/Footer';
import './Layout.css';
import { Header } from '../Header/Header';

export function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
