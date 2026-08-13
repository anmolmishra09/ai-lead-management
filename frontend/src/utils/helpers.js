/**
 * Utility functions for formatting and data manipulation
 */

/**
 * Format date string to display format
 * @param {string} dateString - ISO date string
 * @param {Object} options - Formatting options
 * @returns {string} Formatted date string
 */
export const formatDate = (dateString, options = {}) => {
  if (!dateString) return '';

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';

  const defaultOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options
  };

  return new Intl.DateTimeFormat(undefined, defaultOptions).format(date);
};

/**
 * Format currency value
 * @param {number} value - Numeric value
 * @param {string} currency - Currency code (default: USD)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (value, currency = 'USD') => {
  if (value === null || value === undefined) return '';

  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} length - Maximum length
 * @param {string} suffix - Suffix to append (default: '...')
 * @returns {string} Truncated text
 */
export const truncateText = (text, length = 100, suffix = '...') => {
  if (!text) return '';
  if (text.length <= length) return text;
  return text.slice(0, length) + suffix;
};

/**
 * Get priority color variant
 * @param {string} priority - Priority level (HOT, WARM, COLD)
 * @returns {string} Color variant for badge
 */
export const getPriorityVariant = (priority) => {
  switch (priority) {
    case 'HOT': return 'error';
    case 'WARM': return 'warning';
    case 'COLD': return 'info';
    default: return 'secondary';
  }
};

/**
 * Get status color variant
 * @param {string} status - Lead status
 * @returns {string} Color variant for badge
 */
export const getStatusVariant = (status) => {
  const statusMap = {
    New: 'info',
    Contacted: 'primary',
    Responded: 'success',
    'Follow-Up': 'warning',
    Converted: 'success',
    Lost: 'error'
  };
  return statusMap[status] || 'secondary';
};

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
};

/**
 * Generate unique ID
 * @returns {string} Unique identifier
 */
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} True if valid email
 */
export const isValidEmail = (email) => {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone number format (basic)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid phone format
 */
export const isValidPhone = (phone) => {
  if (!phone) return false;
  // Remove all non-digit characters
  const digitsOnly = phone.replace(/\D/g, '');
  // Check if we have a reasonable number of digits (7-15)
  return digitsOnly.length >= 7 && digitsOnly.length <= 15;
};

/**
 * Calculate lead score based on various factors
 * @param {Object} leadData - Lead information
 * @returns {number} Score from 0-10
 */
export const calculateLeadScore = (leadData) => {
  let score = 0;

  // Budget factor (0-3 points)
  if (leadData.budget) {
    const budgetValues = {
      '<$1,000': 1,
      '$1,000-$5,000': 2,
      '$5,000-$10,000': 3,
      '$10,000+': 3
    };
    score += budgetValues[leadData.budget] || 0;
  }

  // Service factor (0-3 points)
  if (leadData.service) {
    const highValueServices = ['AI Development', 'Web Development', 'Mobile App Development'];
    if (highValueServices.includes(leadData.service)) {
      score += 3;
    } else if (leadData.service === 'UI/UX Design' || leadData.service === 'Cloud Services') {
      score += 2;
    } else {
      score += 1;
    }
  }

  // Message quality factor (0-2 points)
  if (leadData.message) {
    const messageLength = leadData.message.trim().length;
    if (messageLength > 50) {
      score += 2;
    } else if (messageLength > 20) {
      score += 1;
    }
  }

  // Company provided (0-2 points)
  if (leadData.company && leadData.company.trim().length > 0) {
    score += 2;
  }

  // Ensure score is between 0-10
  return Math.min(Math.max(score, 0), 10);
};

export default {
  formatDate,
  formatCurrency,
  truncateText,
  getPriorityVariant,
  getStatusVariant,
  debounce,
  generateId,
  isValidEmail,
  isValidPhone,
  calculateLeadScore
};