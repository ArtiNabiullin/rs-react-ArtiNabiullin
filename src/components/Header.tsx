import { NavLink } from 'react-router';

export function Header() {
  return (
    <header>
      <nav>
        <NavLink to={'/catalog'}>Catalog</NavLink>
        <NavLink to={'/basket'}>Basket</NavLink>
      </nav>
    </header>
  );
}
