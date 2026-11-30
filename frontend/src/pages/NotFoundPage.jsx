/**
 * NotFoundPage Component
 * Clear, user-friendly 404 page for unmatched routes.
 */

import React from 'react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="container" style={{ padding: '96px 16px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '16px', color: 'var(--color-text-muted)' }}>404</h1>
      <h2 style={{ marginBottom: '16px' }}>Page Not Found</h2>
      <p style={{ maxWidth: '460px', margin: '0 auto 32px', color: 'var(--color-text-secondary)' }}>
        The link you followed does not exist or may have been moved.
      </p>
      <Link to="/" className="btn btn-primary">
        Return to Home
      </Link>
    </div>
  );
}
