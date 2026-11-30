/**
 * WorkshopsPage Component
 * Directory of workshops with dynamic, data-driven domain filtering.
 * Never hardcodes domain categories; all filters are derived from runtime workshop data.
 */

import React, { useState, useEffect, useMemo } from 'react';
import { getWorkshops, extractUniqueDomains } from '../services/dataService.js';
import { WorkshopCard } from '../components/WorkshopCard.jsx';

export function WorkshopsPage() {
  const [workshops, setWorkshops] = useState([]);
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAll() {
      try {
        const data = await getWorkshops();
        setWorkshops(data);
      } catch (err) {
        console.error('Failed to retrieve workshops:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, []);

  // Compute unique domains dynamically from loaded workshop data
  const domains = useMemo(() => {
    return extractUniqueDomains(workshops);
  }, [workshops]);

  // Filter workshops based on currently selected domain chip
  const filteredWorkshops = useMemo(() => {
    if (selectedDomain === 'all') return workshops;
    return workshops.filter(w => w.domain.toLowerCase() === selectedDomain.toLowerCase());
  }, [workshops, selectedDomain]);

  return (
    <div className="container" style={{ padding: '48px 16px 80px' }}>
      <header style={{ marginBottom: '36px' }}>
        <h1 style={{ marginBottom: '12px' }}>Live Workshops</h1>
        <p style={{ maxWidth: '640px', fontSize: '1.05rem' }}>
          Intensive 3 to 7 day engineering sprints. Master domain fundamentals, build an inspected GitHub project, and get certified.
        </p>
      </header>

      {/* Dynamic Domain Filter Bar */}
      <div className="filter-bar" role="toolbar" aria-label="Filter workshops by domain">
        <button
          type="button"
          className={`filter-chip ${selectedDomain === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedDomain('all')}
        >
          All Domains ({workshops.length})
        </button>

        {domains.map(domain => {
          const count = workshops.filter(w => w.domain === domain).length;
          return (
            <button
              key={domain}
              type="button"
              className={`filter-chip ${selectedDomain === domain ? 'active' : ''}`}
              onClick={() => setSelectedDomain(domain)}
            >
              {domain} ({count})
            </button>
          );
        })}
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-text-muted)' }}>
          Loading workshops directory...
        </p>
      ) : filteredWorkshops.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <h3>No workshops found for this domain</h3>
          <p style={{ marginTop: '8px' }}>Select "All Domains" or check back shortly for upcoming cohorts.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2">
          {filteredWorkshops.map(workshop => (
            <WorkshopCard key={workshop.slug} workshop={workshop} />
          ))}
        </div>
      )}
    </div>
  );
}
