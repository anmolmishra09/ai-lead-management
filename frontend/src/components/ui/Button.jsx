import PropTypes from 'prop-types';

const Button = ({
  variant = 'contained',
  color = 'primary',
  size = 'md',
  children,
  disabled,
  onClick,
  className,
  startIcon,
  endIcon
}) => {
  // Base classes
  const baseClasses = 'btn';
  const variantClasses = `btn-${variant}`;
  const colorClasses = `btn-${color}`;
  const sizeClasses = `btn-${size}`;

  const classes = [
    baseClasses,
    variantClasses,
    colorClasses,
    sizeClasses,
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      className={classes}
      disabled={disabled}
      onClick={onClick}
    >
      {startIcon && <span className="btn-icon-start">{startIcon}</span>}
      {children}
      {endIcon && <span className="btn-icon-end">{endIcon}</span>}
    </button>
  );
};

Button.propTypes = {
  variant: PropTypes.oneOf(['text', 'outlined', 'contained']),
  color: PropTypes.oneOf(['primary', 'secondary', 'success', 'error', 'warning', 'info']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  children: PropTypes.node.isRequired,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  className: PropTypes.string,
  startIcon: PropTypes.node,
  endIcon: PropTypes.node
};

Button.defaultProps = {
  variant: 'contained',
  color: 'primary',
  size: 'medium',
  disabled: false,
  onClick: undefined,
  className: '',
  startIcon: null,
  endIcon: null
};

export default Button;