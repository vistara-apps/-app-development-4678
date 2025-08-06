import React from 'react';
import { Search, TrendingUp, Bell, BarChart3, AlertCircle } from 'lucide-react';

const EmptyState = ({ 
  variant = 'default', 
  title, 
  description, 
  action, 
  className = '' 
}) => {
  const variants = {
    default: {
      icon: <Search className="w-12 h-12 text-slate-400" />,
      title: title || 'No data available',
      description: description || 'There\'s nothing to show here yet.'
    },
    mentions: {
      icon: <TrendingUp className="w-12 h-12 text-blue-400" />,
      title: title || 'No mentions found',
      description: description || 'We haven\'t detected any mentions for your tracked projects yet. Check back soon!'
    },
    alerts: {
      icon: <Bell className="w-12 h-12 text-orange-400" />,
      title: title || 'No alerts yet',
      description: description || 'You\'ll see alerts here when we detect important market movements or sentiment changes.'
    },
    analytics: {
      icon: <BarChart3 className="w-12 h-12 text-purple-400" />,
      title: title || 'No analytics data',
      description: description || 'Analytics will appear here once we have enough data to analyze.'
    },
    error: {
      icon: <AlertCircle className="w-12 h-12 text-red-400" />,
      title: title || 'Something went wrong',
      description: description || 'We encountered an error while loading your data. Please try again.'
    }
  };

  const config = variants[variant];

  return (
    <div className={`empty-state ${className}`}>
      <div className="empty-state-content">
        <div className="empty-state-icon">
          {config.icon}
        </div>
        <h3 className="empty-state-title">{config.title}</h3>
        <p className="empty-state-description">{config.description}</p>
        {action && (
          <div className="empty-state-action">
            {action}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
