import React from 'react';
import PropTypes from 'prop-types';

const Badge = ({
  variant = 'secondary',
  children,
  className
}) => {
  const variantClasses = {
    primary: 'badge-primary',
    secondary: 'badge-secondary',
    success: 'badge-success',
    error: 'badge-error',
    warning: 'badge-warning',
    info: 'badge-info'
  }[variant] || 'badge-secondary';

  const classes = [
    'badge',
    variantClasses,
    className
  ].filter(Boolean).join(' ');

  return <span className={classes}>{children}</span>;
};

Badge.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'success', 'error', 'warning', 'info']),
  children: PropTypes.node.isRequired,
  className: PropTypes.string
};

Badge.defaultProps = {
  variant: 'secondary',
  children: '',
  className: ''
};

export default Badge;