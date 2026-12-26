import { NavLink } from 'react-router';

export function Header() {
  return (
    <header>
      <h1>Mini-Shop</h1>
      <nav>
        <NavLink to={'/catalog'}>Catalog</NavLink>
        <NavLink to={'/basket'}>Basket</NavLink>
      </nav>
    </header>
  );
}
