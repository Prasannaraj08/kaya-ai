/**
 * Footer Component
 * Universal site footer with brand mission, quick navigation links,
 * and clear notice about the live delivery format (Google Meet + GitHub review).
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig.js';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>{SITE_CONFIG.brandName}</h4>
            <p style={{ maxWidth: '380px', marginBottom: '12px', fontSize: '0.92rem' }}>
              {SITE_CONFIG.description}
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              Built for engineering rigor. No recordings without practice, no certificates without tutor-verified code.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/workshops">All Workshops</Link></li>
              <li><Link to="/verify">Verify a Certificate</Link></li>
              <li><Link to="/about">About & Mission</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Transparency</h4>
            <ul className="footer-links">
              <li><span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Format: {SITE_CONFIG.livePlatform}</span></li>
              <li><span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Cadence: {SITE_CONFIG.sessionDurationText}</span></li>
              <li><span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Review: Public {SITE_CONFIG.projectHost} Repo</span></li>
              <li><a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p>Zero tracking cookies • Zero student data sold • Public cryptographic certificate ledger</p>
        </div>
      </div>
    </footer>
  );
}
