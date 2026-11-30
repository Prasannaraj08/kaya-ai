/**
 * Universal Data Service
 * Provides access to workshops and verified certificates.
 * Transparently queries backend API when available, falling back to local seed data
 * for zero-dependency deployment on Vercel or offline environments.
 */

import { INITIAL_WORKSHOPS, INITIAL_CERTIFICATES } from '../data/seedData.js';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

/**
 * Computes workshop status based on real-time timestamps.
 * A workshop is 'Completed' once ended, 'Closed' once registration closes,
 * or 'Open' if registration is still ongoing.
 */
export function computeWorkshopStatus(workshop, currentDate = new Date()) {
  const end = new Date(workshop.endDate);
  const regClose = new Date(workshop.registrationClosesAt);

  if (currentDate > end) {
    return 'Completed';
  }
  if (currentDate > regClose) {
    return 'Closed';
  }
  return 'Open';
}

/**
 * Normalizes workshop data by attaching dynamic status.
 */
function enrichWorkshop(workshop) {
  return {
    ...workshop,
    status: computeWorkshopStatus(workshop)
  };
}

/**
 * Retrieves all workshops, optionally filtered by domain.
 */
export async function getWorkshops(domainFilter = null) {
  if (API_BASE_URL) {
    try {
      const url = domainFilter
        ? `${API_BASE_URL}/api/workshops?domain=${encodeURIComponent(domainFilter)}`
        : `${API_BASE_URL}/api/workshops`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        return data.map(enrichWorkshop);
      }
    } catch (err) {
      console.warn('API fetch failed, falling back to local data:', err.message);
    }
  }

  // Fallback: evaluate local seed data
  let list = INITIAL_WORKSHOPS.map(enrichWorkshop);
  if (domainFilter && domainFilter !== 'all') {
    list = list.filter(w => w.domain.toLowerCase() === domainFilter.toLowerCase());
  }
  return list;
}

/**
 * Retrieves a single workshop by slug.
 */
export async function getWorkshopBySlug(slug) {
  if (API_BASE_URL) {
    try {
      const res = await fetch(`${API_BASE_URL}/api/workshops/${encodeURIComponent(slug)}`);
      if (res.ok) {
        const data = await res.json();
        return enrichWorkshop(data);
      }
    } catch (err) {
      console.warn('API fetch failed, using local lookup:', err.message);
    }
  }

  const found = INITIAL_WORKSHOPS.find(w => w.slug === slug);
  return found ? enrichWorkshop(found) : null;
}

/**
 * Retrieves a certificate by its unique certificate ID.
 * Returns only the 5 public fields.
 */
export async function getCertificateById(certificateId) {
  const sanitizedId = (certificateId || '').trim().toUpperCase();
  if (!sanitizedId) return null;

  if (API_BASE_URL) {
    try {
      const res = await fetch(`${API_BASE_URL}/api/certificates/${encodeURIComponent(sanitizedId)}`);
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('API lookup failed, falling back to local store:', err.message);
    }
  }

  const match = INITIAL_CERTIFICATES.find(c => c.certificateId.toUpperCase() === sanitizedId);
  return match || null;
}

/**
 * Extracts distinct domains from an array of workshops.
 * Ensures domains remain data-driven without hardcoded values in UI code.
 */
export function extractUniqueDomains(workshops = []) {
  const domainsSet = new Set();
  workshops.forEach(w => {
    if (w.domain) domainsSet.add(w.domain);
  });
  return Array.from(domainsSet);
}
