import { Link } from 'react-router';
import './NotFoundPage.css';

export function NotFoundPage() {
  return (
    <section className="not-found">
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link to="/catalog">Return to catalog</Link>
    </section>
  );
}
