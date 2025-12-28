import React from 'react';
import '../../styles/components/Loader.css';

const Loader = ({ size = 'medium', variant = 'spinner', className = '' }) => {
  if (variant === 'spinner') {
    const sizeClass = `loader-${size}`;
    return <div className={`loader-spinner ${sizeClass} ${className}`}></div>;
  }

  if (variant === 'dots') {
    return (
      <div className={`loader-dots ${className}`}>
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
      </div>
    );
  }

  return null;
};

export default Loader;