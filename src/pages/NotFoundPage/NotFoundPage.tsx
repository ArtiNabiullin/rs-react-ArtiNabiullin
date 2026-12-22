import { Link } from 'react-router';
import './NotFoundPage.css';

export function NotFoundPage() {
  return (
    <section className="not-found-page">
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link className="not-found-page__link" to="/characters">
        Return to catalog
      </Link>
    </section>
  );
}
