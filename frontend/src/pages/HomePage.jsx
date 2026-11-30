/**
 * HomePage Component
 * Minimalist Apple-style landing page.
 * Highlights the live workshop format, upcoming workshops, and the 3-step learning pathway.
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getWorkshops } from '../services/dataService.js';
import { WorkshopCard } from '../components/WorkshopCard.jsx';
import { SITE_CONFIG } from '../config/siteConfig.js';

export function HomePage() {
  const [featuredWorkshops, setFeaturedWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWorkshops() {
      try {
        const all = await getWorkshops();
        setFeaturedWorkshops(all.slice(0, 3));
      } catch (err) {
        console.error('Failed to load featured workshops:', err);
      } finally {
        setLoading(false);
      }
    }
    loadWorkshops();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section style={{ padding: '64px 0 48px', textAlign: 'center', backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--color-accent-soft)', color: 'var(--color-accent)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '20px' }}>
            <span>Live • Cohort-Based • Tutor-Verified</span>
          </div>

          <h1 style={{ maxWidth: '820px', margin: '0 auto 20px', letterSpacing: '-0.03em' }}>
            High-leverage engineering skills learned live, verified in code.
          </h1>

          <p style={{ maxWidth: '640px', margin: '0 auto 32px', fontSize: '1.15rem' }}>
            Short, rigorous 3 to 7 day workshops on {SITE_CONFIG.livePlatform}. Build a production-grade project in your public GitHub repository and earn an unforgeable, publicly verifiable certificate.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/workshops" className="btn btn-primary">
              Browse Workshops →
            </Link>
            <Link to="/verify" className="btn btn-secondary">
              Verify Certificate
            </Link>
          </div>
        </div>
      </section>

      {/* 3-Step Operating Protocol */}
      <section style={{ padding: '64px 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '44px' }}>
            <h2 style={{ marginBottom: '10px' }}>How {SITE_CONFIG.brandName} Operates</h2>
            <p>Simple, human, and transparent from registration to graduation.</p>
          </div>

          <div className="grid grid-cols-3">
            <div className="card">
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-accent)', marginBottom: '12px' }}>01</div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>Register & UPI Pay</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Fill a brief Google Form and pay securely via UPI. The founder confirms your payment manually within 2 hours.
              </p>
            </div>

            <div className="card">
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-accent)', marginBottom: '12px' }}>02</div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>Live on {SITE_CONFIG.livePlatform}</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Meet daily for {SITE_CONFIG.sessionDurationText}. No pre-recorded slides; live interactive coding from mathematical foundations.
              </p>
            </div>

            <div className="card">
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-accent)', marginBottom: '12px' }}>03</div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>Build & Verify</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Publish your project to your GitHub repository. Your tutor personally audits the code before issuing your cryptographically verifiable certificate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Workshops */}
      <section style={{ padding: '64px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h2 style={{ marginBottom: '8px' }}>Upcoming & Current Workshops</h2>
              <p>Explore cohort schedules across engineering domains.</p>
            </div>
            <Link to="/workshops" className="btn btn-secondary btn-sm">
              View All Domains →
            </Link>
          </div>

          {loading ? (
            <p style={{ textAlign: 'center', padding: '48px 0', color: 'var(--color-text-muted)' }}>Loading live workshops...</p>
          ) : (
            <div className="grid grid-cols-3">
              {featuredWorkshops.map(workshop => (
                <WorkshopCard key={workshop.slug} workshop={workshop} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
