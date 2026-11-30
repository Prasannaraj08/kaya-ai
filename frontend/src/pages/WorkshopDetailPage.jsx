/**
 * WorkshopDetailPage Component
 * Detailed view of a workshop: syllabus, delivery logistics, tutor text details,
 * and registration gateway via Google Form + UPI.
 */

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getWorkshopBySlug } from '../services/dataService.js';
import { StatusBadge } from '../components/StatusBadge.jsx';
import { Countdown } from '../components/Countdown.jsx';
import { SITE_CONFIG } from '../config/siteConfig.js';

export function WorkshopDetailPage() {
  const { slug } = useParams();
  const [workshop, setWorkshop] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const found = await getWorkshopBySlug(slug);
        setWorkshop(found);
      } catch (err) {
        console.error('Failed to load workshop details:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '80px 16px', textAlign: 'center' }}>
        <p style={{ color: 'var(--color-text-muted)' }}>Loading workshop syllabus...</p>
      </div>
    );
  }

  if (!workshop) {
    return (
      <div className="container" style={{ padding: '80px 16px', textAlign: 'center' }}>
        <h2>Workshop Not Found</h2>
        <p style={{ marginTop: '12px', marginBottom: '24px' }}>The requested workshop could not be found.</p>
        <Link to="/workshops" className="btn btn-secondary">← Back to Workshops</Link>
      </div>
    );
  }

  const startDateStr = new Date(workshop.startDate).toLocaleDateString('en-IN', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
  const endDateStr = new Date(workshop.endDate).toLocaleDateString('en-IN', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="container" style={{ padding: '48px 16px 80px' }}>
      <div style={{ marginBottom: '24px' }}>
        <Link to="/workshops" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          ← Back to all workshops
        </Link>
      </div>

      <header style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap' }}>
          <span className="badge badge-domain">{workshop.domain}</span>
          <StatusBadge status={workshop.status} />
        </div>
        <h1 style={{ marginBottom: '16px' }}>{workshop.title}</h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '760px', color: 'var(--color-text-secondary)' }}>
          {workshop.summary}
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* Main Workshop Content */}
          <section className="card">
            <h2 style={{ fontSize: '1.35rem', marginBottom: '16px' }}>Workshop Logistics</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', fontSize: '0.95rem' }}>
              <div>
                <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '0.85rem' }}>Duration</span>
                <strong>{workshop.durationDays} Days</strong>
              </div>
              <div>
                <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '0.85rem' }}>Daily Timing</span>
                <strong>{workshop.dailyTime}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '0.85rem' }}>Platform</span>
                <strong>{SITE_CONFIG.livePlatform}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '0.85rem' }}>Dates</span>
                <span>{startDateStr} to {endDateStr}</span>
              </div>
            </div>
          </section>

          {/* Project requirement */}
          <section className="card">
            <h2 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>What You Will Build & Publish</h2>
            <p style={{ fontSize: '1rem', lineHeight: '1.6', marginBottom: '16px' }}>
              {workshop.whatYouBuild}
            </p>
            <div className="notice-box">
              <strong>Evaluation Standard:</strong> Every project is audited in your public GitHub repository by your tutor. No certificate is granted without working, reproducible code.
            </div>
          </section>

          {/* Day by Day syllabus */}
          <section className="card">
            <h2 style={{ fontSize: '1.35rem', marginBottom: '20px' }}>Daily Syllabus Outline</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {workshop.dayOutline.map(day => (
                <div key={day.day} style={{ borderLeft: '2px solid var(--color-accent)', paddingLeft: '16px' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-accent)', textTransform: 'uppercase' }}>
                    Day {day.day}
                  </div>
                  <h3 style={{ fontSize: '1.1rem', margin: '4px 0 8px' }}>{day.title}</h3>
                  <ul style={{ paddingLeft: '18px', color: 'var(--color-text-secondary)', fontSize: '0.92rem' }}>
                    {day.topics.map((t, idx) => (
                      <li key={idx} style={{ marginBottom: '4px' }}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Tutor Info (Rule 9: text only, NO images) */}
          <section className="card">
            <h2 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>Tutor & Evaluation</h2>
            <p style={{ fontSize: '1rem' }}>
              <strong>{workshop.tutorName}</strong>
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '12px' }}>
              {workshop.tutorRole}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
              Conducts daily live Google Meet sessions and provides code review on student pull requests before certificate issuance.
            </p>
          </section>

          {/* Registration Box */}
          <section className="card" style={{ backgroundColor: 'var(--color-surface-alt)', border: '1px solid var(--color-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block' }}>Registration Fee</span>
                <strong style={{ fontSize: '1.8rem', color: 'var(--color-text)' }}>
                  {SITE_CONFIG.currencySymbol}{workshop.fee}
                </strong>
              </div>
              {workshop.status === 'Open' && (
                <div style={{ fontSize: '0.9rem' }}>
                  <Countdown targetDate={workshop.registrationClosesAt} />
                </div>
              )}
            </div>

            {workshop.status === 'Open' ? (
              <div>
                <a
                  href={workshop.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ width: '100%', marginBottom: '14px', textAlign: 'center' }}
                >
                  Register via Google Form (UPI Payment) →
                </a>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>
                  <strong>How payment works:</strong> You will be directed to our official Google Form. Send the fee to the founder UPI handle shown in the form, attach the payment screenshot, and submit. The founder manually verifies your transaction within 2 hours and emails your calendar invitation for Google Meet.
                </p>
              </div>
            ) : (
              <div>
                <button type="button" className="btn btn-secondary btn-disabled" style={{ width: '100%', marginBottom: '12px' }} disabled>
                  {workshop.status === 'Closed' ? 'Registration Closed' : 'Workshop Completed'}
                </button>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>
                  This cohort is no longer accepting new learners. Check back for upcoming dates.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
