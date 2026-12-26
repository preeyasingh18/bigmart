import { Link } from 'react-router-dom'

// Shown for any URL that doesn't match a route
function NotFound() {
  return (
    <div className="page__message">
      <span className="page__message-icon" aria-hidden="true">
        🧭
      </span>
      <p className="page__message-title">This page wandered off</p>
      <p>We couldn’t find what you were looking for.</p>
      <Link to="/" className="btn btn--primary">
        Back to BigMart
      </Link>
    </div>
  )
}

export default NotFound
