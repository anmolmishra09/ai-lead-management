/**
 * Application constants
 */

// Priority levels
export const PRIORITY_LEVELS = [
  { value: 'HOT', label: 'HOT', color: 'error' },
  { value: 'WARM', label: 'WARM', color: 'warning' },
  { value: 'COLD', label: 'COLD', color: 'info' }
];

// Lead statuses
export const LEAD_STATUSES = [
  { value: 'New', label: 'New', color: 'info' },
  { value: 'Contacted', label: 'Contacted', color: 'primary' },
  { value: 'Responded', label: 'Responded', color: 'success' },
  { value: 'Follow-Up', label: 'Follow-Up', color: 'warning' },
  { value: 'Converted', label: 'Converted', color: 'success' },
  { value: 'Lost', label: 'Lost', color: 'error' }
];

// Service types
export const SERVICE_TYPES = [
  { value: 'Web Development', label: 'Web Development' },
  { value: 'Mobile App Development', label: 'Mobile App Development' },
  { value: 'AI Development', label: 'AI Development' },
  { value: 'UI/UX Design', label: 'UI/UX Design' },
  { value: 'Cloud Services', label: 'Cloud Services' },
  { value: 'Other', label: 'Other' }
];

// Budget ranges
export const BUDGET_RANGES = [
  { value: '<$1,000', label: '<$1,000' },
  { value: '$1,000-$5,000', label: '$1,000-$5,000' },
  { value: '$5,000-$10,000', label: '$5,000-$10,000' },
  { value: '$10,000+', label: '$10,000+' }
];

// Follow-up timing (in days)
export const FOLLOW_UP_SCHEDULE = {
  INITIAL: 0,      // Day 0 - Initial contact
  FIRST: 2,        // Day 2 - First follow-up
  SECOND: 5,       // Day 5 - Second follow-up
  FINAL: 10        // Day 10 - Final follow-up
};

// Maximum follow-up attempts
export const MAX_FOLLOW_UP_ATTEMPTS = 3;

// AI score thresholds
export const AI_SCORE_THRESHOLDS = {
  COLD: { min: 0, max: 3 },
  WARM: { min: 4, max: 6 },
  HOT: { min: 7, max: 10 }
};

// Default pagination
export const DEFAULT_ITEMS_PER_PAGE = 25;

// API endpoints
export const API_ENDPOINTS = {
  HELLO: '/',
  DASHBOARD_STATS: '/dashboard/stats',
  LEADS: '/leads',
  LEAD_BY_ID: (id) => `/leads/${id}`,
  ANALYTICS: '/analytics',
  FOLLOW_UPS: '/follow-ups'
};

// Routes
export const ROUTES = {
  LANDING: '/',
  DASHBOARD: '/dashboard',
  LEADS: '/leads',
  LEAD_DETAILS: (id) => `/leads/${id}`,
  FOLLOW_UPS: '/follow-ups',
  ANALYTICS: '/analytics',
  SETTINGS: '/settings'
};

export default {
  PRIORITY_LEVELS,
  LEAD_STATUSES,
  SERVICE_TYPES,
  BUDGET_RANGES,
  FOLLOW_UP_SCHEDULE,
  MAX_FOLLOW_UP_ATTEMPTS,
  AI_SCORE_THRESHOLDS,
  DEFAULT_ITEMS_PER_PAGE,
  API_ENDPOINTS,
  ROUTES
};