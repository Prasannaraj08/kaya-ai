/**
 * Site Configuration
 * Single source of truth for brand metadata, navigation links, and operational rules.
 * All brand labels are configurable here without modifying layout components.
 */

export const SITE_CONFIG = {
  brandName: 'The Brand',
  tagline: 'Practical, live, mentor-led engineering workshops',
  description: 'Short 3 to 7 day live workshops on Google Meet. Build an authentic GitHub project verified by tutors, and earn an unforgeable certificate.',
  contactEmail: 'admissions@thebrand.education',
  currencySymbol: '₹',
  livePlatform: 'Google Meet',
  sessionDurationText: '1 to 1.5 hours/day',
  projectHost: 'GitHub',
  navLinks: [
    { label: 'Home', path: '/' },
    { label: 'Workshops', path: '/workshops' },
    { label: 'Verify Certificate', path: '/verify' },
    { label: 'About', path: '/about' }
  ]
};
