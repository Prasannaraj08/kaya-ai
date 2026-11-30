/**
 * AboutPage Component
 * Presents the educational ethos of The Brand: live cohort learning,
 * tutor-audited GitHub repositories, and zero vanity credentials.
 */

import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig.js';

export function AboutPage() {
  return (
    <div className="container" style={{ padding: '48px 16px 80px', maxWidth: '780px' }}>
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ marginBottom: '16px' }}>About {SITE_CONFIG.brandName}</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>
          We believe engineering capability is demonstrated through working code, not passive video lectures.
        </p>
      </header>

      <section className="card" style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>The Learning Model</h2>
        <p style={{ marginBottom: '16px' }}>
          {SITE_CONFIG.brandName} runs short, focused engineering workshops spanning 3 days to 1 week, for {SITE_CONFIG.sessionDurationText} per day live on {SITE_CONFIG.livePlatform}.
        </p>
        <p style={{ marginBottom: '16px' }}>
          Our format eliminates vanity learning:
        </p>
        <ul style={{ paddingLeft: '20px', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <li><strong>Zero Multiple Choice Quizzes:</strong> Certification is tied strictly to the inspection of code committed to your personal GitHub repository.</li>
          <li><strong>Direct Tutor Code Audits:</strong> Your lead tutor personally examines your repository, commits, and tests before authorizing certificate issuance.</li>
          <li><strong>Universal Engineering Domains:</strong> From AI Datasets to systems programming, workshops are structured around real industrial problems.</li>
        </ul>
      </section>

      <section className="card" style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>Privacy & Human Operations</h2>
        <p style={{ marginBottom: '16px' }}>
          We respect student autonomy and data security:
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.95rem' }}>
          <div style={{ padding: '12px 16px', backgroundColor: 'var(--color-surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            <strong>Manual UPI Verification:</strong> Learners register via Google Form and pay via UPI. The founder personally reconciles transactions, preventing automated tracking and unwanted subscriptions.
          </div>
          <div style={{ padding: '12px 16px', backgroundColor: 'var(--color-surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            <strong>Zero Learner PII Storage:</strong> We do not store phone numbers, payment details, or personal emails on public web databases. Only the recipient's name and repository link appear on the public ledger.
          </div>
          <div style={{ padding: '12px 16px', backgroundColor: 'var(--color-surface-alt)', borderRadius: 'var(--radius-sm)' }}>
            <strong>Open Verification:</strong> Any hiring manager or client can scan the QR code on a certificate to see the authentic GitHub repository authored during the workshop.
          </div>
        </div>
      </section>

      <section className="card">
        <h2 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>Contact & Cohort Inquiries</h2>
        <p style={{ marginBottom: '16px' }}>
          Have questions about an upcoming workshop or want to request a domain sprint for your university or company?
        </p>
        <p>
          Email our team directly at:{' '}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} style={{ fontWeight: 600 }}>
            {SITE_CONFIG.contactEmail}
          </a>
        </p>
      </section>
    </div>
  );
}
