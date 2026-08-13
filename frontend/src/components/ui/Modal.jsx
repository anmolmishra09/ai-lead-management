import React from 'react';
import PropTypes from 'prop-types';
import { useEffect } from 'react';

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  footerActions,
  className
}) => {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const classes = [
    'modal-backdrop',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {title && <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>}
        <div className="modal-body">
          {children}
        </div>
        {footerActions && <div className="modal-footer">
          {footerActions}
        </div>}
      </div>
    </div>
  );
};

Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  footerActions: PropTypes.node,
  className: PropTypes.string
};

Modal.defaultProps = {
  isOpen: false,
  title: '',
  children: null,
  footerActions: null,
  className: ''
};

export default Modal;