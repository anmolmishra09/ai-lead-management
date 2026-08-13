import PropTypes from 'prop-types';

const Card = ({
  title,
  value,
  icon,
  color = 'primary',
  children,
  className
}) => {
  const colorClasses = {
    primary: 'card-primary',
    secondary: 'card-secondary',
    success: 'card-success',
    error: 'card-error',
    warning: 'card-warning',
    info: 'card-info'
  }[color] || 'card-primary';

  const classes = [
    'card',
    colorClasses,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {icon && <div className="card-icon">{icon}</div>}
      {title && <h3 className="card-title">{title}</h3>}
      {value && <div className="card-value">{value}</div>}
      {children && <div className="card-content">{children}</div>}
    </div>
  );
};

Card.propTypes = {
  title: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  icon: PropTypes.node,
  color: PropTypes.oneOf(['primary', 'secondary', 'success', 'error', 'warning', 'info']),
  children: PropTypes.node,
  className: PropTypes.string
};

Card.defaultProps = {
  title: '',
  value: '',
  icon: null,
  color: 'primary',
  children: null,
  className: ''
};

export default Card;