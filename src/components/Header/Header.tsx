import { NavLink } from 'react-router';
import './Header.css';
import { useTheme } from '../../context/Theme/ThemeContext';

export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="app-header">
      <h1>Mini-Shop</h1>
      <nav className="app-nav" aria-label="Main navigation">
        <NavLink to={'/catalog'}>Catalog</NavLink>
        <NavLink to={'/cart'}>Cart</NavLink>
      </nav>
      <button type="button" onClick={toggleTheme}>
        {theme === 'light' ? 'Dark🌙' : 'Light☀️'}
      </button>
    </header>
  );
}
