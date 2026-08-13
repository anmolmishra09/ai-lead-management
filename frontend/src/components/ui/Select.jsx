import React from 'react';
import PropTypes from 'prop-types';

const Select = ({
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled,
  error,
  helperText,
  className
}) => {
  const hasError = error && error.length > 0;

  const selectClasses = [
    'select-field',
    hasError ? 'select-error' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="select-group">
      {label && <label className="select-label">{label}</label>}
      <div className="select-wrapper">
        <select
          value={value || ''}
          onChange={onChange}
          placeholder={placeholder || ''}
          disabled={disabled}
          className={selectClasses}
        >
          {!value && placeholder && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}
          {options.map((option, index) => (
            <option key={index} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {helperText && <p className="select-helper-text">{helperText}</p>}
      {hasError && <p className="select-error-text">{error}</p>}
    </div>
  );
};

Select.propTypes = {
  label: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      label: PropTypes.string.isRequired
    })
  ),
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  error: PropTypes.string,
  helperText: PropTypes.string,
  className: PropTypes.string
};

Select.defaultProps = {
  label: '',
  value: '',
  placeholder: 'Select an option',
  disabled: false,
  error: '',
  helperText: '',
  className: '',
  options: []
};

export default Select;