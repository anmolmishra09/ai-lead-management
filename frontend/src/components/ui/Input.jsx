import React from 'react';
import PropTypes from 'prop-types';

const Input = ({
  type = 'text',
  label,
  value,
  onChange,
  placeholder,
  disabled,
  error,
  helperText,
  className,
  startAdornment,
  endAdornment
}) => {
  const hasError = error && error.length > 0;

  const inputClasses = [
    'input-field',
    hasError ? 'input-error' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="input-group">
      {label && <label className="input-label">{label}</label>}
      <div className="input-wrapper">
        {startAdornment && <span className="input-adornment start">{startAdornment}</span>}
        <input
          type={type}
          value={value || ''}
          onChange={onChange}
          placeholder={placeholder || ''}
          disabled={disabled}
          className={inputClasses}
        />
        {endAdornment && <span className="input-adornment end">{endAdornment}</span>}
      </div>
      {helperText && <p className="input-helper-text">{helperText}</p>}
      {hasError && <p className="input-error-text">{error}</p>}
    </div>
  );
};

Input.propTypes = {
  type: PropTypes.string,
  label: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  error: PropTypes.string,
  helperText: PropTypes.string,
  className: PropTypes.string,
  startAdornment: PropTypes.node,
  endAdornment: PropTypes.node
};

Input.defaultProps = {
  type: 'text',
  label: '',
  value: '',
  placeholder: '',
  disabled: false,
  error: '',
  helperText: '',
  className: '',
  startAdornment: null,
  endAdornment: null
};

export default Input;