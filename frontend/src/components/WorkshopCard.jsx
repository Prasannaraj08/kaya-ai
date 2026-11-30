/**
 * WorkshopCard Component
 * Displays summary metadata for a workshop: domain, dates, fee, tutor text details,
 * and status badge. Enforces the zero-tutor-photo rule (text only).
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { StatusBadge } from './StatusBadge.jsx';
import { Countdown } from './Countdown.jsx';
import { SITE_CONFIG } from '../config/siteConfig.js';

export function WorkshopCard({ workshop }) {
  const startDateStr = new Date(workshop.startDate).toLocaleDateString('en-IN', {
    month: 'short',
    day: 'numeric'
  });
  const endDateStr = new Date(workshop.endDate).toLocaleDateString('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
        <span className="badge badge-domain">{workshop.domain}</span>
        <StatusBadge status={workshop.status} />
      </div>

      <h3 style={{ marginBottom: '10px' }}>
        <Link to={`/workshops/${workshop.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
          {workshop.title}
        </Link>
      </h3>

      <p style={{ fontSize: '0.92rem', marginBottom: '18px', flexGrow: 1 }}>
        {workshop.summary}
      </p>

      {/* Workshop Schedule & Delivery details */}
      <div style={{ padding: '12px 14px', backgroundColor: 'var(--color-surface-alt)', borderRadius: 'var(--radius-sm)', marginBottom: '18px', fontSize: '0.88rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
          <span style={{ color: 'var(--color-text-muted)' }}>Duration:</span>
          <strong>{workshop.durationDays} Days ({workshop.dailyTime})</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
          <span style={{ color: 'var(--color-text-muted)' }}>Dates:</span>
          <span>{startDateStr} – {endDateStr}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--color-text-muted)' }}>Tutor:</span>
          {/* Text-only tutor info; zero photos per Rule 9 */}
          <span><strong>{workshop.tutorName}</strong> ({workshop.tutorRole})</span>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block' }}>Fee</span>
          <strong style={{ fontSize: '1.25rem', color: 'var(--color-text)' }}>
            {SITE_CONFIG.currencySymbol}{workshop.fee}
          </strong>
        </div>

        {workshop.status === 'Open' ? (
          <Link to={`/workshops/${workshop.slug}`} className="btn btn-primary btn-sm">
            View & Register →
          </Link>
        ) : (
          <Link to={`/workshops/${workshop.slug}`} className="btn btn-secondary btn-sm">
            View Details
          </Link>
        )}
      </div>

      {workshop.status === 'Open' && (
        <div style={{ marginTop: '12px', fontSize: '0.82rem', textAlign: 'right' }}>
          <Countdown targetDate={workshop.registrationClosesAt} />
        </div>
      )}
    </div>
  );
}
