import { Link } from 'react-router';

function NotFound() {
  return (
    <div className="not-found-page">
      <h2>404 - Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="details-link">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
