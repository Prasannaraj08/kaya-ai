/**
 * Countdown Component
 * Real-time deadline indicator showing time remaining until registration closes.
 * Automatically updates every minute and transitions cleanly upon expiry.
 */

import React, { useState, useEffect } from 'react';

export function Countdown({ targetDate }) {
  const calculateTimeLeft = () => {
    const diff = new Date(targetDate) - new Date();
    if (diff <= 0) {
      return null;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    return { days, hours, minutes };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 60000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (!timeLeft) {
    return <span style={{ color: 'var(--color-warning)', fontWeight: 600 }}>Registration closed</span>;
  }

  const { days, hours, minutes } = timeLeft;
  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0 || days > 0) parts.push(`${hours}h`);
  parts.push(`${minutes}m`);

  return (
    <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>
      {parts.join(' ')} left to register
    </span>
  );
}
