import React from 'react';

const SkeletonCard = ({ variant = 'default', className = '' }) => {
  const variants = {
    default: (
      <div className="card animate-pulse">
        <div className="skeleton-line h-6 w-3/4 mb-4"></div>
        <div className="skeleton-line h-4 w-full mb-2"></div>
        <div className="skeleton-line h-4 w-2/3"></div>
      </div>
    ),
    metric: (
      <div className="metric-card animate-pulse">
        <div className="flex items-center justify-between mb-2">
          <div className="skeleton-circle w-6 h-6"></div>
          <div className="skeleton-line h-3 w-8"></div>
        </div>
        <div className="skeleton-line h-8 w-16 mb-1"></div>
        <div className="skeleton-line h-3 w-20"></div>
      </div>
    ),
    mention: (
      <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg animate-pulse">
        <div className="flex items-center space-x-3">
          <div className="skeleton-circle w-10 h-10"></div>
          <div>
            <div className="skeleton-line h-4 w-24 mb-1"></div>
            <div className="skeleton-line h-3 w-16"></div>
          </div>
        </div>
        <div className="text-right">
          <div className="skeleton-line h-4 w-12 mb-1"></div>
          <div className="skeleton-line h-3 w-8"></div>
        </div>
      </div>
    ),
    alert: (
      <div className="alert-item animate-pulse">
        <div className="skeleton-line h-4 w-full mb-2"></div>
        <div className="skeleton-line h-3 w-24"></div>
      </div>
    )
  };

  return (
    <div className={className}>
      {variants[variant]}
    </div>
  );
};

export default SkeletonCard;
