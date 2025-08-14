import React from 'react';

const LoadingSpinner = ({ size = 'medium', message = 'Yuklanmoqda...', overlay = false }) => {
  const sizeClasses = {
    small: 'spinner-small',
    medium: 'spinner-medium',
    large: 'spinner-large'
  };

  const spinnerClass = sizeClasses[size] || sizeClasses.medium;

  const content = (
    <div className={`loading-container ${overlay ? 'loading-overlay' : ''}`}>
      <div className="loading-content">
        <div className={`loading-spinner ${spinnerClass}`}>
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
        </div>
        {message && <p className="loading-message">{message}</p>}
      </div>
    </div>
  );

  return content;
};

// Full page loading component
export const PageLoader = ({ message = 'Sahifa yuklanmoqda...' }) => (
  <div className="page-loader">
    <LoadingSpinner size="large" message={message} />
  </div>
);

// Button loading state
export const ButtonLoader = () => (
  <div className="button-loader">
    <div className="btn-spinner"></div>
  </div>
);

export default LoadingSpinner;