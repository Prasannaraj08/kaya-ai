/**
 * StatusBadge Component
 * Displays real-time operational status (Open, Closed, Completed)
 * with accessible color-coding and semantic labels.
 */

import React from 'react';

export function StatusBadge({ status }) {
  const normalizedStatus = (status || 'Open').toLowerCase();

  let badgeClass = 'badge badge-open';
  let label = 'Registration Open';

  if (normalizedStatus === 'closed') {
    badgeClass = 'badge badge-closed';
    label = 'Registration Closed';
  } else if (normalizedStatus === 'completed') {
    badgeClass = 'badge badge-completed';
    label = 'Workshop Completed';
  }

  return (
    <span className={badgeClass} role="status">
      ● {label}
    </span>
  );
}
