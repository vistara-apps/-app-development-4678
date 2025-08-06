import React from 'react';

const ProgressBar = ({ 
  value, 
  max = 100, 
  size = 'md', 
  variant = 'primary', 
  showLabel = true, 
  className = '',
  animated = true 
}) => {
  const percentage = Math.min((value / max) * 100, 100);
  
  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
    xl: 'h-6'
  };

  const variantClasses = {
    primary: 'progress-primary',
    success: 'progress-success',
    warning: 'progress-warning',
    error: 'progress-error',
    sentiment: percentage > 60 ? 'progress-success' : percentage < 40 ? 'progress-error' : 'progress-warning'
  };

  return (
    <div className={`progress-container ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-slate-300">
            {variant === 'sentiment' ? 'Sentiment Score' : 'Progress'}
          </span>
          <span className="text-sm font-semibold">
            {variant === 'sentiment' ? `${percentage.toFixed(0)}%` : `${value}/${max}`}
          </span>
        </div>
      )}
      <div className={`progress-track ${sizeClasses[size]}`}>
        <div 
          className={`progress-fill ${variantClasses[variant]} ${animated ? 'progress-animated' : ''}`}
          style={{ width: `${percentage}%` }}
        >
          {animated && <div className="progress-shine"></div>}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
